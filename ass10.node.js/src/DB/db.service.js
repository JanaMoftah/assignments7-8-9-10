


export const createUser=async({model,data}={})=>
{
    return await model.create(data)
}

export const findOne=async({model,filter={},options={},}={})=>
{
    const doc=model.findOne(filter)
    if(options.populate)
        doc.populate(options.populate);
    if(options.skip)
        doc.skip(options.skip)
    if(options.limit)
        doc.skip(options.limit)
    return await  doc.exec();
}