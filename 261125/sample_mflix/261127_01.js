// db 접속
use sample_mflix

db.movies.find()

db.movies.aggregate([
  {
    $sort: {"year": 1, "title": 1}
  },
  {
    $group: {
      _id: "$year",
      firstMovie: {$first: "$title"},
      lastMovie: {$last: "$title"}
    },
  },
  {
    $sort: {"_id": 1}
  },
])

db.movies.aggregate([
  {
    $group: {
      _id: "$year",
      avgTitleLength: {
        $avg: {
          $strLenCP: {
              $toString: "$title"
          }
        }
      }
    }
  }
])

db.movies.aggregate([
  {
    $group: {
      _id: "$year",
      avgTitleLength: {
        $round: [
            {
              $avg: {
                $strLenCP: {
                    $toString: "$title"
              }
            }
          }, 2
        ]
      }
    }
  }
])

// 연산자 : $avg, $sum, $min, $max : 누산기 연산자
// $group 이라는 식을 실행했을 때, 그룹의 대상이 되는 열 이외의 열의 최상위 사용
// $round : 누산기 연산자 x, 산술 표현식 연산자

db.movies.aggregate([
  {
    $group: {
      _id: "$year",
      avgTitleLength: {
        $avg: {
          $strLenCP: {
              $toString: "$title"
          }
        }
      }
    }
  },
  {
    $project: {
      _id: 1,
      avgTitleLength: {
        $trunc: ["$avgTitleLength", 2]
      }
    }
  }
])

db.movies.aggregate([
    {$match: {year: {$gte: 2000}}},
    {$count: "movies_since_2000"}
])

// 연산할 때만 $가 붙음, sort는 열만 필요하니까 $없어도 됨
db.movies.aggregate([
    {$sort: {"year": 1, "title": 1}},
    {$limit: 10}
])

db.movies.aggregate([
    {$unwind: "$genres"},
    {$limit: 10}
])


db.movies.aggregate([
    {$sort: {"imdb.rating": 1}},
    {$limit: 10}
])

