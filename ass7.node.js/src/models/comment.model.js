import { Model ,DataTypes} from "sequelize";
import { sequelize } from "../DB/connectionDB.js";
import UserModel from "./user.model.js";
import { postModel } from "./post.model.js";



export class commentModel extends Model{};

commentModel.init(
    {
        content:{
            type:DataTypes.TEXT,
            allowNull:false
        },
        postId:
        {
            type:DataTypes.INTEGER,
            allowNull:false
        },
        userId:
        {
            type:DataTypes.INTEGER,
            allowNull:false
        }
    },
    {
        sequelize,
        modelName:"comment",
        timestamps:true
    }
)

commentModel.belongsTo(UserModel,{foreignKey:"userId"})
commentModel.belongsTo(postModel,{foreignKey:"postId"})


UserModel.hasMany(commentModel,{foreignKey:"userId"})
postModel.hasMany(commentModel,{foreignKey:"postId"})
