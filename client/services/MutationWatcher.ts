import { Translator } from './Translator';

export class MutationWatcher {
  private observer: MutationObserver | null = null;

  startObserving(targetNodeId: string) {
    const table = document.getElementById(targetNodeId);
    if (!table) {
      console.warn(`Cannot start observer: Node with ID ${targetNodeId} not found`);
      return;
    }

    this.observer = new MutationObserver(async (mutations) => {
      const newElements: Element[] = [];
      for (const mutation of mutations) {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            const el = node as Element;
            if (el.nodeType === 1) { // ELEMENT_NODE
              if (el.classList && el.classList.contains('__t')) {
                newElements.push(el);
              }
              // Also find nested __t elements
              const children = el.querySelectorAll ? el.querySelectorAll('.__t') : [];
              newElements.push(...Array.from(children));
            }
          });
        }
      }
      
      if (newElements.length > 0) {
        await Translator.translateElements(newElements);
      }
    });

    this.observer.observe(table, { childList: true, subtree: true });
    console.log('✅ MutationObserver active');
  }

  stopObserving() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }
}
