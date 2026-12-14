import { useState } from 'react';
import Header from './components/Header/Header.jsx';
import ArticleCard from './components/ArticleCard/ArticleCard.jsx';
import CommentInput from './components/CommentInput/CommentInput.jsx';
import Avatar from './components/Avatar/Avatar.jsx';
import { articles } from './data/articles.js';
import { previewUrl } from './data/previews.js';
import { formatDate } from './data/format.js';
import styles from './App.module.css';

const feed = articles.slice(0, 6);

const initialComments = [
  { id: 1, author: 'Олег', text: 'Пересмотрел после рецензии. Сцена с дрезиной всё так же лучшая.' },
  { id: 2, author: 'Катя', text: 'Согласна про большой экран, дома фильм теряет половину.' },
];

export default function App() {
  const [comments, setComments] = useState(initialComments);

  function addComment(text) {
    setComments([...comments, { id: Date.now(), author: 'Вы', text }]);
  }

  return (
    <>
      <Header onPost={() => console.log('Новая рецензия')} />
      <main className={styles.main}>
        <section id="feed">
          <h1 className={styles.heading}>Свежие рецензии</h1>
          <div className={styles.grid}>
            {feed.map((article) => (
              <ArticleCard
                key={article.id}
                title={article.title}
                author={article.author}
                date={formatDate(article.publishedAt)}
                previewText={article.previewText}
                imageUrl={previewUrl(article.image)}
                tags={article.tags}
                likes={article.likes}
                comments={article.id === 1 ? comments.length : 0}
              />
            ))}
          </div>
        </section>

        <section id="discussion" className={styles.discussion}>
          <h2>Комментарии к рецензии на «{articles[0].film}»</h2>
          <ul className={styles.comments}>
            {comments.map((comment) => (
              <li key={comment.id} className={styles.comment}>
                <Avatar size={36} />
                <div>
                  <strong>{comment.author}</strong>
                  <p>{comment.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <CommentInput onSubmit={addComment} />
        </section>
      </main>
    </>
  );
}
