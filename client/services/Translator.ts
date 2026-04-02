import { Meteor } from 'meteor/meteor';

export class Translator {
  static async translateElements(elements: Element[]): Promise<void> {
    for (const el of elements) {
      const original = el.textContent?.trim();
      if (original && !el.hasAttribute('data-translated')) {
        try {
          const translated = await Meteor.callAsync('translate', original);
          if (translated !== original) {
            el.textContent = translated;
            el.setAttribute('data-translated', 'true');
            console.log(`✓ Translated: "${original}" → "${translated}"`);
          }
        } catch (error) {
          console.error(`Translation failed:`, error);
        }
      }
    }
  }

  static async refreshAll(): Promise<void> {
    document.querySelectorAll('.__t').forEach((el) => {
      el.removeAttribute('data-translated');
    });
    await this.translateElements(Array.from(document.querySelectorAll('.__t')));
    console.log('Translations refreshed');
  }
}
