
export function test_quary(req,res){

        const {names, age, agegt, agelt } = req.query
       let filter = {}

        if (age) {
            filter = {
                age: Number(age)
            }
        } 
        else if (agegt && agelt) {
            filter = {
                age: {
                    $gte: Number(agegt),
                    $lte: Number(agelt)
                }
            }
        } 
        else if (agegt) {
            filter = {
                age: {
                    $gte: Number(agegt)
                }
            }
        } 
        else if (agelt) {
            filter = {
                age: {
                    $lte: Number(agelt)
                }
            }
            
        }


    else if (names) {
    filter = {
        name: {
            $regex: `^${names}`,
            $options: "i"
        }
    }
}


return filter
}