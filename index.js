// Async/Await = Async = makes a function return a promise
//                            Await = makes an async function wait for a promise

// Allows you write asynchronous code in a synchronous manner
// Async doesn't have resolve or reject parameters
// Everything after Await is placed in an event queue

function bersihkanRumah(){

    return new Promise((resolve, reject) => {
        setTimeout(() => {

const bersihinrumah = true;

if (bersihinrumah){
    resolve("Saya sudah bersihkan rumah");
}

else{
    reject("Saya belum bersihkan rumah");
}

        resolve("Saya sudah bersihkan rumah");
    }, 3000);
    });
}

function bacaBuku(){

    return new Promise((resolve, reject) => {
        setTimeout(() => {

const bacabuku = true;

if (bacabuku){
    resolve("Saya sudah baca buku");
}

else{
    reject("Saya belum baca buku");
}

        resolve("Saya sudah baca buku");
    }, 1000);
    });
}

function siramBunga(){

    return new Promise((resolve, reject) => {
        setTimeout(() => {

const sirambunga = true;

if (sirambunga){
    resolve("Saya sudah siram bunga");
}

else{
    reject("Saya belum siram bunga");
}

        resolve("Saya sudah siram bunga");
    }, 500);
    });
}

async function lakukantugas(){

    try{
        const bersihkanRumahResult = await bersihkanRumah();
        console.log(bersihkanRumahResult);
    
        const bacaBukuResult = await bacaBuku();
        console.log(bacaBukuResult);
    
        const siramBungaResult = await siramBunga();
        console.log(siramBungaResult);
        
        console.log("Saya sudah selesai melakukan tugas!");
    }
    catch(error){
        console.error(error);
    }
}

lakukantugas()
