# Аватарки клиентов

Сюда кладутся картинки профилей для секции «Клиенты» на главной.

Имя файла = ник в Instagram. Расширение любое: `.jpg`, `.png` или `.webp`.
Квадратные, желательно не меньше 320×320.

| Файл                   | Профиль             |
| ---------------------- | ------------------- |
| `dami_collection_kg`   | DAMI Collection     |
| `encaravto`            | Encar-Auto          |
| `ginekolog.kg`         | Центр гинекологии   |
| `mollynails.kg`        | Molly Nail Studio   |
| `marrymagic_kg`        | Marry Magic         |
| `sen.bishkek`          | SEN                 |
| `waynare`              | Waynare Auto        |
| `uletnye_veshy_kg`     | Улётные вещи        |
| `skazka_kg`            | Сказка              |
| `english_tutor_mia`    | English with Mia    |

После того как файлы окажутся здесь, каждому клиенту в `src/lib/content.ts`
нужно дописать строку:

```ts
avatar: "/clients/dami_collection_kg.jpg",
```

Без неё карточка покажет монограмму — это штатное поведение, не ошибка.
Класть можно не все сразу.
