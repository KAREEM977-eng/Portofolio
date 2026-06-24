


//Declaration let x;
//Assignment  x = 2 ; 

//let online = true;


//console.log(typeof online)

/*
let student = 4; 
student = student + 1;
student = student - 1;
student = student * 1;
student = student / 1;
student = student ** 1;
student = student % 1;

*/
/*
student += 1;
student -= 1;
student *= 1;
student /= 1;
student **= 1;
student %= 1;
*/
/*
student++
student--

*/


/*
1 parenthesis
2 exponents
3 multiplaction & devision & modulo
4 addtion and subtraction

*/

let username;

let Sub = document.getElementById('sub').onclick = function () {


    username = document.getElementById('User').value;
    alert(`Welcome ` + username);

}

let Logo = document.getElementById('click');
let List = document.querySelectorAll('.menu');






Logo.onclick = function () {

    if (window.innerWidth < 600) {
        List.forEach(function (item) {

            item.classList.toggle('opacit')
        })

}





}











