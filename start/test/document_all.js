require('./env.js')




function checkDocumentAll() {
    if (typeof document.all === 'undefined'&&document.all.length){
        console.log("检测通过")
    }
    else {
        console.log("检测未通过")
    }
}


checkDocumentAll()