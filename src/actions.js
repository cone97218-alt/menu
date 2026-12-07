// Action handlers for script-exclusive built-ins, slash commands, recorded click steps, and custom JS snippets

function applyFullscreenMode(enabled, hideSendForm) {
  if (enabled) {
    doc.body.classList.add('stqm-fullscreen-mode');
    if (hideSendForm) {
      doc.body.classList.add('stqm-fullscreen-hide-send');
    } else {
      doc.body.classList.remove('stqm-fullscreen-hide-send');
    }
  } else {
    doc.body.classList.remove('stqm-fullscreen-mode', 'stqm-fullscreen-hide-send');
  }
}

async function runSlashCommand(cmd) {
  const command = String(cmd || '').trim();
  if (!command) return;
  const ctx = getSTContext();
  try {
    if (ctx && typeof ctx.executeSlashCommandsWithOptions === 'function') {
      await ctx.executeSlashCommandsWithOptions(command);
      return;
    }
    if (ctx && typeof ctx.executeSlashCommands === 'function') {
      await ctx.executeSlashCommands(command);
      return;
    }
    const parser = await importST('/scripts/slash-commands/SlashCommandParser.js').catch(() => null);
    if (parser && typeof parser.executeSlashCommandsWithOptions === 'function') {
      await parser.executeSlashCommandsWithOptions(command);
      return;
    }
  } catch (err) {
    console.error('[ST-Menu] Slash command error:', err);
    notify('error', '执行斜杠命令失败: ' + (err?.message || String(err)));
    return;
  }
  notify('warning', '当前 SillyTavern 版本不支持直接执行斜杠命令');
}

async function runRecordedSteps(btn) {
  const steps = Array.isArray(btn.steps) ? btn.steps.filter(Boolean) : [];
  if (!steps.length) {
    notify('warning', `自定义按钮「${btn.label}」未配置任何点击目标`);
    return;
  }

  const delayMs = Number(btn.delayMs) >= 0 ? Number(btn.delayMs) : 140;
  const targetSteps = btn.onlyLastStep ? [steps[steps.length - 1]] : steps;

  for (let i = 0; i < targetSteps.length; i++) {
    const selector = targetSteps[i];
    let el = null;
    try {
      el = doc.querySelector(selector);
    } catch {
      notify('error', `无效的选择器: ${selector}`);
      return;
    }
    if (!el) {
      notify('warning', `第 ${i + 1} 步未找到目标元素，请确认对应扩展已加载`);
      return;
    }
    triggerClick(el);
    if (i < targetSteps.length - 1 && delayMs > 0) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
}

async function runCustomJs(btn, ctxInfo) {
  const code = String(btn.code || '').trim();
  if (!code) {
    notify('warning', `自定义 JS 按钮「${btn.label}」代码为空`);
    return;
  }
  const { mesId = null, mesEl = null, isUser = false } = ctxInfo || {};
  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const fn = new AsyncFunction('host', 'doc', 'mesId', 'mesEl', 'isUser', 'notify', 'getContext', code);
    await fn(host, doc, mesId, mesEl, isUser, notify, getSTContext);
  } catch (err) {
    console.error('[ST-Menu] Custom JS error:', btn.label, err);
    notify('error', `「${btn.label}」执行出错: ${err?.message || String(err)}`);
  }
}

async function executeBuiltinAction(actionId, ctxInfo) {
  const { mesId, clickedTextSnippet } = ctxInfo || {};
  const stCtx = getSTContext();

  try {
    switch (actionId) {
      case 'fullscreen': {
        const cur = store.get();
        const next = !cur.fullscreenEnabled;
        store.update({ fullscreenEnabled: next });
        applyFullscreenMode(next, cur.fullscreenHideSendForm);
        break;
      }

      case 'swipeLeft': {
        const btn = doc.querySelector('.last_mes .swipe_left');
        if (btn) triggerClick(btn);
        else notify('info', '没有可切换的上一条回复');
        break;
      }

      case 'swipeRight': {
        const btn = doc.querySelector('.last_mes .swipe_right');
        if (btn) triggerClick(btn);
        else notify('info', '当前消息无法滑动生成新回复');
        break;
      }

      case 'startGen': {
        const sendBtn = doc.getElementById('send_but');
        if (sendBtn) triggerClick(sendBtn);
        else if (stCtx && typeof stCtx.generate === 'function') await stCtx.generate();
        break;
      }

      case 'stopGen': {
        const stopBtn = doc.getElementById('mes_stop');
        if (stopBtn) triggerClick(stopBtn);
        else if (stCtx && typeof stCtx.stopGeneration === 'function') stCtx.stopGeneration();
        break;
      }

      case 'editSegmented': {
        if (mesId == null) return;
        openEnhancedEditor(mesId, { mode: 'segmented', clickedTextSnippet });
        break;
      }

      case 'editFull': {
        if (mesId == null) return;
        openEnhancedEditor(mesId, { mode: 'full', clickedTextSnippet });
        break;
      }

      case 'deleteMessage': {
        if (mesId == null || !stCtx?.chat?.[mesId]) return;
        const confirmed = await openConfirmDialog({
          title: '删除消息',
          message: `确定要永久删除当前第 #${mesId} 楼消息吗？此操作无法撤销。`,
          confirmText: '确认删除',
          cancelText: '取消',
          danger: true,
        });
        if (!confirmed) return;
        if (typeof stCtx.deleteMessage === 'function') {
          await stCtx.deleteMessage(mesId, undefined, false);
        } else {
          await deleteMessagesBatch([mesId]);
        }
        notify('success', `已删除第 #${mesId} 楼消息`);
        break;
      }

      case 'manageMessages': {
        openMessageManagerModal(mesId);
        break;
      }

      default:
        notify('warning', `未知操作: ${actionId}`);
    }
  } catch (err) {
    console.error('[ST-Menu] Action error:', actionId, err);
    notify('error', `操作执行失败: ${err?.message || String(err)}`);
  }
}
