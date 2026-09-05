
// :::::::::::::::::: Post Mthods :::::::::::::::::::

  userSchema.post("save", async function (doc) {
      if (this.$locals.alreadyLogged) return;
  this.$locals.alreadyLogged = true;
  console.log(doc)
  console.log('User saved:', doc.email);
  });


  userSchema.post("findOne", function (doc) {
    if (!doc) {
        console.log("User not jugalshrama found");
        return;
    }

    console.log(doc.name);
    console.log(doc.email);
});

