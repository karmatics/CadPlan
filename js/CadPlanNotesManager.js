class CadPlanNotesManager {
  /**
   * Manages global author/inventor notes using the production Library/DictationWidget.
   * Notes are saved to localStorage and can be bundled into prompts or exported to file.
   */
  static STORAGE_KEY = 'cadplan_author_notes';

  static getNotes() {
    return localStorage.getItem(this.STORAGE_KEY) || '';
  }

  static saveNotes(text) {
    localStorage.setItem(this.STORAGE_KEY, text || '');
  }

  static openDialog() {
      const hostContainer = document.body;

      const wrap = makeElement('div', {
        style: {
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          minHeight: '460px',
          gap: '8px',
          color: 'var(--dr-text)',
          fontFamily: 'var(--dr-font-sans)'
        }
      });

      const header = makeElement('div', {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '6px 4px',
          borderBottom: '1px solid var(--dr-border)',
          fontSize: '11px',
          color: 'var(--dr-text-subtle)'
        }
      }, [
        makeElement('span', {}, '🎙️ Voice Dictation & Working Notes (CadPlan)'),
        makeElement('span', { id: 'cadplan-notes-char-count' }, `${this.getNotes().length} chars`)
      ]);
      wrap.appendChild(header);

      const widgetMount = makeElement('div', {
        style: { flex: '1', minHeight: '340px', display: 'flex', flexDirection: 'column' }
      });
      wrap.appendChild(widgetMount);

      let widget = null;
      if (typeof DictationWidget !== 'undefined') {
        widget = new DictationWidget({
          placeholder: '🎙️ Speak to dictate working notes, or type here freely...'
        });
        widgetMount.appendChild(widget.getElement());

        const saved = this.getNotes();
        if (saved) {
          widget.setText(saved);
        }

        widget.subscribe((text) => {
          this.saveNotes(text);
          const countEl = document.getElementById('cadplan-notes-char-count');
          if (countEl) countEl.textContent = `${text.length} chars`;
        });
      } else {
        const textarea = makeElement('textarea', {
          style: {
            width: '100%', flex: '1', background: 'var(--dr-surface)', color: 'var(--dr-text)',
            border: '1px solid var(--dr-border)', borderRadius: '6px', padding: '10px',
            fontFamily: 'monospace', fontSize: '13px'
          }
        });
        textarea.value = this.getNotes();
        textarea.oninput = (e) => this.saveNotes(e.target.value);
        widgetMount.appendChild(textarea);
      }

      const footer = makeElement('div', {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '8px',
          borderTop: '1px solid var(--dr-border)',
          gap: '8px',
          flexWrap: 'wrap'
        }
      }, [
        makeElement('button', {
          className: 'dr-nav-btn',
          onclick: () => {
            const text = this.getNotes();
            const blob = new Blob([text], { type: 'text/markdown' });
            const url = URL.createObjectURL(blob);
            const a = makeElement('a', { href: url, download: `CadPlan_AuthorNotes_${Date.now()}.md` });
            a.click();
            URL.revokeObjectURL(url);
          }
        }, '💾 Download .md'),

        makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } }, [
          makeElement('button', {
            className: 'dr-nav-btn',
            style: { background: '#271052', color: 'var(--dr-purple)', borderColor: '#8257e5' },
            onclick: () => {
              const notesText = this.getNotes();
              if (!notesText.trim()) {
                alert('Notes buffer is empty.');
                return;
              }
              const res = CadPlanItemNotes.dispatchToOutbox('CadPlan Author Voice Notes', notesText);
              if (res.channel === 'clipboard-fallback') {
                alert('✓ Copied notes to clipboard!');
              } else {
                alert(`✓ Dispatched author notes directly to Luno Outbox via [${res.channel}]!`);
              }
            }
          }, '📤 Send to Outbox'),

          makeElement('button', {
            className: 'dr-nav-btn',
            style: { color: 'var(--dr-amber)', borderColor: 'var(--dr-amber-border)' },
            onclick: () => {
              CadPlanItemNotes.openPromptBuilderDialog();
            }
          }, '⚡ Build Prompt'),

          makeElement('button', {
            className: 'dr-nav-btn',
            onclick: (e) => {
              const btn = e.currentTarget;
              navigator.clipboard.writeText(this.getNotes()).then(() => {
                const orig = btn.textContent;
                btn.textContent = '✓ Copied!';
                setTimeout(() => { btn.textContent = orig; }, 1800);
              });
            }
          }, '📋 Copy'),

          makeElement('button', {
            className: 'dr-nav-btn primary',
            onclick: () => {
              dlg.close();
            }
          }, 'Done')
        ])
      ]);
      wrap.appendChild(footer);

      const dlg = UITools.makeDialog({
        title: '📝 CadPlan Author Notes & Voice Dictation',
        size: [580, 560],
        position: [Math.max(20, (window.innerWidth - 580) / 2), 60],
        contentElement: wrap,
        appendTo: hostContainer,
        onClose: () => {
          if (widget && typeof widget.destroy === 'function') {
            widget.destroy();
          }
        }
      });

      return dlg;
    }
}

globalThis.CadPlanNotesManager = CadPlanNotesManager;
if (typeof module !== 'undefined' && module.exports) module.exports = CadPlanNotesManager;