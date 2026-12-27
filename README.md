# Картки м'язів і кісток

Інтерактивні картки для вивчення анатомії за лекціями «Мышцы» і «Кости».

- **М'язи**: 82 м'язи з малюнком, латинською й російською назвою, початком (O), прикріпленням (I), функцією (F) і нервом (N).
  https://eksider.github.io/muscle-flashcards/
- **Кістки**: 24 схеми з номерами (186 карток), латинська й російська назва, атлас Синельникова.
  https://eksider.github.io/muscle-flashcards/kistky.html
- **3D-атлас**: скелет і 82 м'язи, пошук назв п'ятьма мовами, три версії показу: усе тіло, м'яз із його кістками, лише вибране.
  https://eksider.github.io/muscle-flashcards/atlas.html

Режими: картки з позначкою «Знаю / Повторити», тест з варіантами відповіді, оглядові малюнки.

Озвучка: кожну назву можна прослухати латиною й російською, змінити швидкість мовлення (0,5–1,5×) і тренуватися в режимі «На слух».
Записи в `audio/` синтезовано голосом Microsoft Ava. Наголоси в латині голос ставить сам, тому вони можуть відрізнятися від прийнятих на лекціях.

## 3D-моделі

Файли `3d/*.glb` походять із [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy) (Gauthier Kervyn; на основі BodyParts3D, The Database Center for Life Science), узяті з даних 1.2.0 проєкту [Svitylo 3D Anatomy Atlas](https://github.com/authorOd/3d-anatomy-atlas). Їх спрощено, перегруповано, а позначки прикріплень звірено з лекцією. Ліцензія цих файлів — [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Повний перелік: [credits.html](https://eksider.github.io/muscle-flashcards/credits.html).

Після змін у `3d/viewer.src.js` перезбери переглядач (потрібні `three` і `esbuild`):

```
esbuild 3d/viewer.src.js --bundle --minify --format=esm --outfile=3d/viewer.js
```

Перед комітом змін у стилях, скриптах чи моделях запусти `node stamp.mjs`: він оновлює версію файлів, щоб браузер не змішував нову сторінку зі старими файлами з кешу.
