// Action handlers for ST native features, preset extensions, mirrored items, and custom buttons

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
    } catch (err) {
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

async function copyTextToClipboard(text) {
  try {
    if (host.navigator && host.navigator.clipboard && host.navigator.clipboard.writeText) {
      await host.navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = doc.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;';
    doc.body.appendChild(ta);
    ta.select();
    doc.execCommand('copy');
    ta.remove();
    return true;
  } catch {
    return false;
  }
}

async function executeBuiltinAction(actionId, ctxInfo) {
  const { mesId, mesEl, isUser, clickedTextSnippet } = ctxInfo || {};
  const stCtx = getSTContext();

  try {
    switch (actionId) {
      case 'startGen': {
        const sendBtn = doc.getElementById('send_but');
        if (sendBtn) {
          triggerClick(sendBtn);
        } else if (stCtx && typeof stCtx.generate === 'function') {
          await stCtx.generate();
        }
        break;
      }

      case 'stopGen': {
        const stopBtn = doc.getElementById('mes_stop');
        if (stopBtn) {
          triggerClick(stopBtn);
        } else if (stCtx && typeof stCtx.stopGeneration === 'function') {
          stCtx.stopGeneration();
        }
        break;
      }

      case 'continueGen': {
        const btn = doc.getElementById('option_continue');
        if (btn) triggerClick(btn);
        else await runSlashCommand('/continue');
        break;
      }

      case 'regenerate': {
        const btn = doc.getElementById('option_regenerate');
        if (btn) triggerClick(btn);
        else await runSlashCommand('/regenerate');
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

      case 'impersonate': {
        const btn = doc.getElementById('option_impersonate');
        if (btn) triggerClick(btn);
        else await runSlashCommand('/impersonate');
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

      case 'copyMessage': {
        if (mesId == null || !stCtx?.chat?.[mesId]) return;
        const ok = await copyTextToClipboard(stCtx.chat[mesId].mes || '');
        if (ok) notify('success', `已复制第 #${mesId} 楼消息`);
        else notify('error', '复制失败，请检查剪贴板权限');
        break;
      }

      case 'toggleHide': {
        if (mesId == null || !stCtx?.chat?.[mesId]) return;
        const msg = stCtx.chat[mesId];
        const isHidden = Boolean(msg.is_system || msg.extra?.is_system);
        try {
          const chatsMod = await importST('/scripts/chats.js');
          if (chatsMod && typeof chatsMod.hideChatMessageRange === 'function') {
            await chatsMod.hideChatMessageRange(mesId, mesId, isHidden);
            notify('success', isHidden ? `已显示第 #${mesId} 楼` : `已隐藏第 #${mesId} 楼`);
            return;
          }
        } catch {}
        // Fallback: click native hide button inside message
        const hideBtn = mesEl?.querySelector('.mes_hide, .mes_unhide');
        if (hideBtn) triggerClick(hideBtn);
        else await runSlashCommand(isHidden ? `/unhide ${mesId}` : `/hide ${mesId}`);
        break;
      }

      case 'deleteMessage': {
        if (mesId == null || !stCtx?.chat?.[mesId]) return;
        const confirmed = await openConfirmDialog({
          title: '删除消息',
          message: `确定要永久删除第 #${mesId} 楼消息吗？此操作无法撤销。`,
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

      case 'createBranch': {
        if (mesId == null) return;
        const branchBtn = mesEl?.querySelector('.mes_create_branch');
        if (branchBtn) {
          triggerClick(branchBtn);
          return;
        }
        try {
          const bm = await importST('/scripts/bookmarks.js');
          if (bm && typeof bm.branchChat === 'function') {
            await bm.branchChat(mesId);
            return;
          }
        } catch {}
        await runSlashCommand(`/branch-create ${mesId}`);
        break;
      }

      case 'createCheckpoint': {
        if (mesId == null) return;
        const cpBtn = mesEl?.querySelector('.mes_create_bookmark');
        if (cpBtn) {
          triggerClick(cpBtn);
          return;
        }
        await runSlashCommand(`/checkpoint-create ${mesId}`);
        break;
      }

      case 'manageMessages': {
        openMessageManagerModal(mesId);
        break;
      }

      case 'manageChats': {
        const btn = doc.getElementById('option_select_chat');
        if (btn) triggerClick(btn);
        else notify('warning', '未找到管理聊天记录入口');
        break;
      }

      case 'newChat': {
        const btn = doc.getElementById('option_start_new_chat');
        if (btn) triggerClick(btn);
        else await runSlashCommand('/newchat');
        break;
      }

      case 'closeChat': {
        const btn = doc.getElementById('option_close_chat');
        if (btn) triggerClick(btn);
        else await runSlashCommand('/closechat');
        break;
      }

      case 'fullscreen': {
        const cur = store.get();
        const next = !cur.fullscreenEnabled;
        store.update({ fullscreenEnabled: next });
        applyFullscreenMode(next, cur.fullscreenHideSendForm);
        break;
      }

      case 'authorNote': {
        const btn = doc.getElementById('option_toggle_AN');
        if (btn) triggerClick(btn);
        else notify('warning', '未找到作者注释入口');
        break;
      }

      case 'characterNote': {
        const btn = doc.getElementById('option_toggle_CFG');
        if (btn) triggerClick(btn);
        else notify('warning', '未找到 CFG 缩放入口');
        break;
      }

      case 'scrollTop': {
        const chat = doc.getElementById('chat');
        if (chat) chat.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      }

      case 'scrollBottom': {
        const chat = doc.getElementById('chat');
        if (chat) chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' });
        break;
      }

      // === Built-in 3rd-party Extension Presets ===
      case 'extApi': {
        if (host.ApiConfigManager && typeof host.ApiConfigManager.show === 'function') {
          host.ApiConfigManager.show();
        } else {
          notify('warning', 'API 配置管理器扩展未加载或未启用');
        }
        break;
      }

      case 'extPurifier': {
        const btn = doc.querySelector('#blai-wand-btn, #bl-wand-btn, #blai-wand-btn-panel, #bl-wand-btn-panel');
        if (btn) {
          triggerClick(btn);
        } else {
          const popup = doc.querySelector('#blai-purifier-popup, #bl-purifier-popup');
          if (popup) {
            popup.style.display = 'flex';
          } else {
            notify('warning', '屏蔽词净化助手扩展未加载或未启用');
          }
        }
        break;
      }

      case 'extPurifierDiff': {
        if (mesId == null) return;
        const diffBtn = doc.querySelector(`.blai-diff-btn[data-index="${mesId}"], .bl-diff-btn[data-index="${mesId}"]`);
        if (diffBtn) triggerClick(diffBtn);
        else notify('warning', '该消息未被修改或没有净化记录');
        break;
      }

      case 'extPromptViewer': {
        const promptBtn = Array.from(doc.querySelectorAll('.list-group-item'))
          .find((el) => el.textContent && el.textContent.includes('提示词查看器'));
        if (promptBtn) triggerClick(promptBtn);
        else notify('warning', '未找到酒馆助手(JS-Slash-Runner)提示词查看器接口');
        break;
      }

      case 'extRandomInspect': {
        const rm = host.RandomMacro || window.RandomMacro;
        if (rm && typeof rm.openInspect === 'function') {
          await rm.openInspect();
        } else {
          notify('warning', '未找到随机宏引擎扩展或未启用');
        }
        break;
      }

      case 'extImageTag': {
        if (mesId == null) return;
        const tagBtn = doc.querySelector(`#chat .mes[mesid="${mesId}"] .bbi-tag-action`);
        if (tagBtn) {
          tagBtn.click();
          return;
        }
        if (isUser) {
          notify('info', '当前消息为用户消息，生图拓展仅支持为 AI 回复生成生图 Tag');
        } else if (typeof host.STBaiBaiImage === 'undefined' && !doc.querySelector('.bbi-tag-action')) {
          notify('warning', '柏宝绘（生图拓展）未加载或未启用');
        } else {
          notify('warning', '该楼层未找到生图 Tag 生成按钮或当前聊天已被排除');
        }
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
