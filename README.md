# HW 08: Observer Pattern (Спостерігач)

Цей проєкт демонструє використання структурних патернів проєктування (Composite, Bridge) та поведінкового патерна **Спостерігач (Observer)** на прикладах з практичного TypeScript-контексту для реактивного відстеження процесу рендерингу.

## Використані патерни

* **Компонувальник (Composite)** – дозволяє створювати деревоподібні структури об'єктів (клас `Section` поводиться як елемент документа `DocNode`, але водночас містить список інших `DocNode` — дочірніх елементів, забезпечуючи роботу з деревоподібною ієрархією як з єдиним об'єктом).
* **Міст (Bridge)** – розділяє абстракцію структури документа (класи `Paragraph`, `List`, `Section`) та реалізацію її відображення (інтерфейс `DocRenderer` та його конкретні реалізації), що дозволяє змінювати формати відображення без модифікації самих вузлів документа.
* **Спостерігач (Observer)** – реалізує реактивний шар відстеження рендерингу. Кожен елемент документа після завершення своєї генерації надсилає подію з детальним контекстом (тип, вміст, час виконання) центральному видавцю `RenderEventPublisher`, який сповіщає всіх зареєстрованих підписників (логер, збирач статистики, профайлер часу).

## Запуск та демонстрація

Приклад генерації у форматі Markdown:
```bash
npx ts-node src/main.ts markdown output.md
```

Приклад генерації у форматі HTML:
```bash
npx ts-node src/main.ts html output.html
```

Приклад виведення у чистому тексті в консоль:
```bash
npx ts-node src/main.ts plain
```

---

### Приклад виводу логів рендерингу в консолі:
```text
[Log] Rendered Paragraph (44 chars)
[Log] Rendered Paragraph (53 chars)
[Log] Rendered List (3 items)
[Log] Rendered Section ("Composite", level 2)
[Log] Rendered Paragraph (34 chars)
[Log] Rendered List (2 items)
[Log] Rendered Section ("Bridge", level 2)
[Log] Rendered Section ("Основні патерни", level 2)
[Log] Rendered Section ("Структурні патерни", level 1)
[Summary] Rendered 4 sections, 3 paragraphs, 2 lists
[Performance] Total render time: 5ms
```

---

## Створення нового підписника

Для додавання нового спостерігача (наприклад, для надсилання аналітики про завершення рендерингу головного заголовка) достатньо реалізувати інтерфейс `RenderEventSubscriber`:

```typescript
// src/subscribers/RenderAnalyticsSubscriber.ts
import { RenderEventSubscriber } from '../interfaces/RenderEventSubscriber';
import { RenderContext } from '../interfaces/RenderContext';

export class RenderAnalyticsSubscriber implements RenderEventSubscriber {
  update(context: RenderContext): void {
    if (context.type === 'Section' && context.level === 1) {
      console.log(`[Analytics] Головний розділ "${context.content}" успішно згенеровано!`);
    }
  }
}
```

Та зареєструвати його у файлі `src/main.ts`:
```typescript
import { RenderAnalyticsSubscriber } from './subscribers/RenderAnalyticsSubscriber';

RenderEventPublisher.subscribe(new RenderAnalyticsSubscriber());
```
