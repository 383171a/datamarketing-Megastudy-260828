// 각 연도별로 가장 많은 평점을 받은 영화의 제목과 평점을 출력

db.movies.find() //_id

// 내가 한거
//db.movies.aggregate([
//    {
//        $lookup: {
//            from: "comments",
//            localField: "_id",
//            foreignField: "movie_id",
//            as: "movie_comments"
//        }
//    },
//    {$group: {_id:"$year", topRating: {$avg: "$imdb.rating"}}},
//    {
//        $project: {
//            _id: 0,
//            title: 1, 
//            movie_comments: {
//                $map: {
//                    input: "$movie_comments",
//                    as: "comment",
//                    in: "$$comment.text"
//                }              
//            }
//        }
//    },
//    {
//        $limit: 10
//    }
//    
//])

db.movies.aggregate([
    { $sort: { "year": 1, "imdb.rating": -1 }},
    { $group: {
        _id: "$year",
        title: { $first: "$title" },
        maxRating: { $first: "$imdb.rating" }
    }},
    {
        $project: {
            _id: 0,
            year: "$_id",
            title: "$title",
            maxRating: "$maxRating"
        }
    },
    
    
    { $sort: { maxRating: -1 }}
])