use sample_mflix

db.movies.find()
db.comments.find()

// 장르별 사용횟수 내림차순 정렬
db.movies.aggregate([
    {$unwind: "$genres"},
    {$group: {_id: "$genres", count: {$sum: 1}}},
    {$sort: {count: -1}},
    {$project: {_id: 0, genres: "$_id", movieCount: "$count"}}
])


// 평균평점이 가장 높은 감독과 해당 감독의 실제 평균 평점 
// mongoDB : unwind > bigQuery : unnest


db.movies.aggregate([
    {$unwind: "$directors"},
    {$group: {_id: "$directors", avgRating: {$avg: "$imdb.rating"}}},
    {$sort: {avgRating: -1}},
    {$limit: 1},
    {$project: {_id: 0, director: "$_id", avgRating: "$avgRating"}}
])

// 각 영화의 제목과 해당 영화에 대해 댓글을 남긴 사용자들(나-정답)
db.movies.aggregate([
    {$lookup: {
        from: "comments",
        localField: "_id",
        foreignField: "movie_id",
        as: "movie_comments"
    }},
    {$project: {_id: 0, title: 1, users: "$movie_comments.name"}}
 
])
















