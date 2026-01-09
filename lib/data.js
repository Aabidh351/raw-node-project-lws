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

//Read data from file
lib.read = (dir,file,callback) =>{
    fs.readFile(lib.baseDir+dir+'/'+file+'.json', 'utf8', (err,data)=>{
        callback(err,data);
    })
}

//Update an existing file
lib.update = (dir, file, data, callback) =>{
    fs.open(lib.baseDir+dir+'/'+file+'.json', 'r+', (err, fileDescriptor)=>{
        if(!err && fileDescriptor){
            const stringData = JSON.stringify(data);

            fs.ftruncate(fileDescriptor,(err2)=>{
                if(!err2){
                    //Write data and close the file
                    fs.writeFile(fileDescriptor, stringData, (err3)=>{
                        if(!err3){
                            //close the file
                            fs.close(fileDescriptor, (err4)=>{
                                if(!err4){
                                    callback(false);
                                }
                                else callback('Error closing the file!');
                            })
                        }
                        else callback('Error writing the file!');
                    })
                }
                else callback('Error truncating the file!');
            })
        }
        else{
            callback('Error updating! The file may not exist..');
        }
    })
}

//Delete a file
lib.delete= (dir,file,callback)=>{
    //Unlink a file
    fs.unlink(lib.baseDir+dir+'/'+file+'.json', (err5)=>{
        if(!err5) {
            callback(false);
        }
        else callback('Error Deleting the file!');

    })
}

module.exports = lib;
