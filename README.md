# Кадр — блог о кино (React)

Главная страница блога: лента рецензий, лайки, комментарии к рецензии.

## Запуск

Нужен Node.js 18 или новее.

```bash
npm install
npm run dev
```

Приложение откроется на <http://localhost:5173/>.

## Компоненты

| Компонент | Props | Состояние |
|---|---|---|
| `LikeButton` | `initialCount` | `count` — число лайков, `liked` |
| `CommentInput` | `placeholder`, `onSubmit` | `text` — текст комментария |
| `ArticleCard` | `title`, `author`, `date`, `previewText`, `imageUrl`, `tags`, `likes`, `comments` | нет |
| `Button` | `children`, `variant`, `icon`, `type`, `disabled`, `onClick` | нет |
| `Avatar` | `src`, `size` | нет |
| `Header` | `onPost` | нет |

Список комментариев хранится в `App`.
