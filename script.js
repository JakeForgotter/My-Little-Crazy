const secret = document.getElementById("secret");

function glitch(duration, callback){

    secret.classList.add("glitch");

    setTimeout(()=>{

        secret.classList.remove("glitch");

        if(callback){

            callback();

        }

    },duration);

}

function showSecret(){

    glitch(700,()=>{

        secret.classList.add("visible");

        setTimeout(()=>{

            glitch(700,()=>{

                secret.classList.remove("visible");

            });

        },5000);

    });

}

setInterval(showSecret,37000);