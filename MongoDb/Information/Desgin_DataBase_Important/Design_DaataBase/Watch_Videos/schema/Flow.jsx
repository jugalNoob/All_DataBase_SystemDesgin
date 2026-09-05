User
----
_id
name
email

        │
        │ 1
        │
        ▼
UploadVideo
-----------
_id
userId  ---------> User._id
videoName
videoUrl
views

        ▲
        │
        │
WatchHistory
------------
_id
userId ---------> User._id
videoId --------> UploadVideo._id
watchTime
watchedAt