import { usersModel } from "./model/users.model.js";
import postsModel from "./model/posts.model.js";
import commentsModel from "./model/comments.model.js";

// User has many posts and posts belong to one user
usersModel.hasMany(postsModel, { foreignKey: "userId" });
postsModel.belongsTo(usersModel, { foreignKey: "userId" });

// Posts has many comments and comments has one Post
postsModel.hasMany(commentsModel, { foreignKey: "postId" });
commentsModel.belongsTo(postsModel, { foreignKey: "postId" });

// User has many comments 
usersModel.hasMany(commentsModel, { foreignKey: "userId" });
commentsModel.belongsTo(usersModel, { foreignKey: "userId" });
