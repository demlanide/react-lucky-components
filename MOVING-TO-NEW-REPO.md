# Moving this package to its own GitHub repo

Краткий чеклист. Подробная инструкция со сборкой и npm — в **README.md** (раздел «Repo setup»).

1. **Создай новый репо** на GitHub (например `your-username/react-native-components`).

2. **Скопируй в корень нового репо** (не в подпапку):
   - `package.json`, `tsconfig.json`, `tsconfig.build.json`
   - `README.md`, `.storybook/` (папка целиком), `src/` (целиком)
   - `.gitignore` (если есть; иначе добавь в него `node_modules/`, `dist/`)

3. **В новом репо** отредактируй `package.json`:
   - `name`: например `"@your-username/react-native-components"`
   - `repository.url`: URL нового репо

4. **Сборка перед публикацией:**  
   `npm install` → `npm run build` (создаётся `dist/`). При `npm publish` сборка запустится сама (`prepublishOnly`).

5. **Подключение в split-buddy** (до или после npm):
   - Локально: `"@your-username/react-native-components": "file:../path/to/react-native-components"`
   - С GitHub: `"@your-username/react-native-components": "github:your-username/react-native-components#main"`
   - Из npm: `"@your-username/react-native-components": "^0.1.0"`

6. **Публикация в npm:**  
   `npm login` → `npm publish --access public` (для scoped-пакетов).
