const fs = require('fs');
const path = require('path');

const lib = {}

// console.log(__dirname);
lib.baseDir = path.join(__dirname, '/../.data/');

//write data to file
lib.create = function(dir, file, data, callback){
    fs.open(lib.baseDir+dir+'/'+file+'.json','wx', function(err,fileDrescriptor){
        if(!err && fileDrescriptor){
            //convert data to String
            const stringData = JSON.stringify(data);

            //write data to file and then close it
            fs.writeFile(fileDrescriptor, stringData, function(err2){
                if(!err2){
                    fs.close(fileDrescriptor, function(err3){
                        if(!err3) callback(false);
                        else callback('Error closing the file. The file might be closed already');
                    })
                }
                else callback('Error writing to new file!');
            })
        }
        else callback(err);
    })
}

module.exports = lib;
