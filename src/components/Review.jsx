export default function Review({review, i}) {
  return (
    <div className="card p-3 mb-2" key={i}>
      <small className="text-muted">{new Date(review.date).toLocaleDateString('en-GB')}</small>
      {review.rating == 1 ?
        <span>
          <i
            className="fa-sharp fa-solid fa-thumbs-up"
            style={{ color: 'darkgreen' }}
          />
        </span>: <i
          className="fa-sharp fa-solid fa-thumbs-down"
          style={{ color: '#dc2909' }}
        /> }
      <h6 className="card-title mb-0">{review.author ? review.author.name : 'Guest'}</h6>
      <div className="card-body">{review.description}</div>
    </div>
  )
}
