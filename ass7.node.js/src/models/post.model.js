import { DataTypes,Model } from "sequelize"
import UserModel from "./user.model.js"
import { sequelize } from "../DB/connectionDB.js";


export class postModel extends Model{}

postModel.init(
    {
        title:
        {
            type:DataTypes.STRING,
            allowNull:false
        },
        content:
        {
            type:DataTypes.TEXT,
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
        modelName:"post",
        timestamps:true,
        paranoid:true,
        
    }
)

postModel.belongsTo(UserModel,{
    onDelete:"CASCADE",
    onUpdate:"CASCADE",
    foreignKey:"userId"
})
UserModel.hasMany(postModel,{foreignKey:"userId"})
