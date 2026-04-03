function Comments({ comments, caption }) {
  return (
    <div className="comments">
      <p><strong>Caption:</strong> {caption}</p>
      {comments.map((c) => (
        <p key={c.id}>{c.text}</p>
      ))}
    </div>
  );
}

export default Comments;