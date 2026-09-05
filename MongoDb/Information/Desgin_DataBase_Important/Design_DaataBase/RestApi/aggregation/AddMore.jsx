12. Messages Sent Today



db.messages.find({
  $expr: {
    $eq: [
      {
        $dayOfMonth: "$createdAt"
      },
      13
    ]
  }
})



{ name:/^.{4}/i$ }

expr:{
  eq:[{$strLenCP:'$name' } , 3]
}