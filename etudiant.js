// creation d'une classe
class Etudiant{
    constructor(nom,age){
        this.nom=nom;
        this.age=age;
    }
}
let Et1=new Etudiant("Rami",23)
let Et2=new Etudiant("mouhamed",21)



// création de la méthode info() dans la classe Etudiant
class Etudiant{
    constructor(nom,age) {
      this.nom=nom;
      this.age=age;  
    }
    info(){
        return 'Etudiant nom: ${this.nom} a pour age : ${this.age}'
    }
}



// appel de la méthode info() par les objets et1 et2
let et1=new Etudiant("Rami",23);
console.log(et1.info());
let et2=new Etudiant("mouhamed",21)
console.log(et2.info());



// héritage de classe
class Stagiaire extends Etudiant{
    constructor(nom,age,stage){
        super(nom,age);
        this.stage=stage;
    }
    info(){
        return 'Stagiaire nom:${this.nom} a pour age :${this.age} stage:${this.stage}'
    }
}




//la méthode info() peut être codé de la maniére suivante
info() {
    return '${super.info()} stage :${this.stage}'
}
  //super(nom,age):fait appelle au constructeur de la classe mére Etudiant





//création de deux instances de stagiaire stg1 et stg2
let stg1= new Stagiaire ("Rami",23,"dev modile");
console.log(stg1.info())
let stg2=new Stagiaire("mouhamed",21,"dev web")
console.log(stg2.info());




//modules
//voir module index.js
import Etudiant,{ Etablissement , info} from './Etudiant.js'



//module Etudiant.js
const Etablissement='GENIO'
class Etudiant{
    constructor(nom,age){
        this.nom=nom;
        this.age=age;
    }
}
function info(etudiant){
    return 'nom:${etudiant.nom} age:${etudiant.age}'
}
export default Etudiant
export {Etablissement,info}



//il est indique à:
export const Etablissement='GENIO'
export default class Etudiant{
    constructor(nom,age){
        this.nom=nom;
        this.age=age;
    }
}
export function info(etudiant){
    return 'nom:${etudiant.nom} age:${etudiant.age}'
}




//module index.js
import Etudiant,{Etablissement,info} from './Etudiant.js'
let etd1=new Etudiant("Rami",33)
console.log(info(etd1))




//utilisation des aléas
import Etd1,{ Etablissementas Etab,info} from './Etudiant.js' 
let etd1=new Etd ("Rami",33)
console.log(info(etd1)+"Etablissement:"+Etab)




//template literals
const Salutation="salut"
const nom="Rami"
        //avec template literals
        console.log('${salutation} ${nom}')
        //est identique a 
        console.log(salutation+" "+nom)



//l'opérateur conditionnel ternaire
let isMember=true;
let remise=isMember==true?0.2:0.1
console.log("remise:",remise)



//object destructing
const personne={
    nom:"mouhamed",
    age:33,
    adresse:{rue:14,ville:"Tunis"}
}
const nom=personne.nom
const age=personne.age
const rue=personne.adresse.rue
const ville=personne.adresse.ville
console.log(nom,age,rue,ville)
//est identique a
const {nom,age,adresse:{rue},adresse:{ville}}=personne
console.log(nom,age,rue,ville)


//destructing avec fonction
const personne={
    nom:"mouhamed",
    age:33,
    adresse:{rue:14,ville:"Tunis"}
}
function presentation({nom,age,adresse:{rue},adresse:{ville}}){
    console.log("salut",nom,age,rue,ville)
}
presentation(personne)
//opération sur array
const personnes = [
{ nom: "Rami", age: 33, estMember: true },
{ nom: "Mohamed", age: 24, estMember: false },
{ nom: "Arij", age: 45, estMember: true },
{ nom: "Meriam", age: 37, estMember: false },
];
const noms=personnes.map(function(pers){return pers.nom})
console.log(noms)




//la méthode filtre
const personnes = [
{ nom: "Rami", age: 33, estMember: true },
{ nom: "Mohamed", age: 24, estMember: false },
{ nom: "Arij", age: 45, estMember: true },
{ nom: "Meriam", age: 37, estMember: false },
];
const persAgés=personnes.filter(function(pers){return
pers.age>=35})
console.log(persAgés)



//la méthode find
const personnes = [
{ nom: "Rami", age: 33, estMember: true },
{ nom: "Mohamed", age: 24, estMember: false },
{ nom: "Arij", age: 45, estMember: true },
{ nom: "Meriam", age: 37, estMember: false }, ];
const pers1=personnes.find(function(pers){return
pers.age>=45})
console.log(pers1)



//la méthode reduce
const clients = [
{ nom: "Rami", montant: 4500 },
{ nom: "Mohamed", montant: 2300 },
{ nom: "Arij", montant: 5500 },
{ nom: "Meriam", montant: 7700 },
];
const totalMontants=clients.reduce(function(total,client){
return total+=client.montant
},0);
console.log(totalMontants)



//destructing d'un array
let numbers=[10.20.30.40.50]
const[a.b.c...rest]=numbers;
console.log(a.b.rest);


//créer une copie d'une array
const numbers2=[...nombers]
console.log(numbers2)



//permuter les valeurs de deux variables
let x=10;
let y=20;
[x,y]=[y,x]
console.log("x=",x,"y=",y)


//la récursivité
function fact(n){
    if(n===0){
        return 1
    }
    else{
        return n* fact(n-1)
    }
}
console.log(fact(4))


//fermetures
function computer(){
    let count=1
    return function(){
        count++
        return count
    }
}
let next=computer()
console.log(next())
console.log(next())
console.log(next())
console.log(next())



//fonction as first-class object
spanHeure=document.getElementById("spHeure")
spanMinute=document.getElementById("spMinute")
spanSecond=document.getElementById("spSecond")
let iniTime={heure:10,minute:23,second:5}
let currentTime=initTime

let timer=null
function incrementer(temps){
    time={...temps}
    return function(){
        time.second++
        if(time.second>=60){
            time.second=0
            time.minute++
            if(time.minute>=60){
                time.minute=0
                time.heure++
            }
        }
        affiche(time)
        currentTime=time
        return time
    }
}
function affiche(time){
    spanHeure.innerHTML=time.heure;
    spanMinute.innerHTML=time.minute;
    spanSecond.innerHTML=time.second;
}
function stopTimer(){
    if(timer){
        clearInterval(timer);
    }
    timer=null;
}
function incrementerTimer(){
    stopTimer()
    let next=incrementer(currentTime)
    timer=setInterval(next,1000);
}


///arrow fonction
function somme(a,b){
    returna+b
}
//peut-être ecrite en utilisant arrow function
const mySomme=(a,b)=>a+b
console.log(mySomme(3,4))


//l'opérateur de propagation spread
function produit(a,b,c){
    return a*b*c
}
let numbers=[2,3,4]
console.log(produit(...numbers))



//pures fonctions
let mutateVlue=10;
function impureFonction(newValue){
    return mutateVlue += nexVlue
}
impureFonction(20)
console.log(mutateValue)
//rendu 30
immutableValue=10
function pureFonction(newValue){
    return immutableValue+newValue
}
pureFonction(20)
console.log(immutableValue)


//pures fonctions et arrays
//ajouter un element dans la liste
myList=[1,2,3,4,5]
function pureAppend(value){
appendMyList=[...myList,value];
return appendMyList;}
//affichage
console.log(pureAppend(10))
//rendu [1,2,3,4,5,10]
console.log(myList)
//rendu [1,2,3,4,5]



//insérer dans un array
const months = ['Jan', 'March', 'April', 'June'];
months.splice(1, 0, 'Feb');
// inserts at index 1
console.log(months);
// expected output: Array ["Jan", "Feb", "March", "April", "June"]
months.splice(4, 1, 'May');
// replaces 1 element at index 3
console.log(months);
// expected output: Array ["Jan", "Feb", "March", "April", "May"]





//inject avec pure fonction
let dontMutateInjection = [6, 7, 8];
function pureInject(index,newValue) {
return [
...dontMutateInjection.slice(0, index),
newValue,
...dontMutateInjection.slice(index)
]
}
console.log('----------------')
console.log(pureInject(1,10))
//rendu [6,10,7,8]
console.log(dontMutateInjection)
//rendu [6,7,8]



//supprimer un élément d'un array
const inscriptions=[
{id:10,nom:'Rami',filiere:'DEV'},
{id:11,nom:'Arij',filiere:'DEV'},
{id:12,nom:'Mohamed',filiere:'DEV'},
{id:13,nom:'Meriam',filiere:'DEV'}
];
function pureDeleteFonction(id){
return [...inscriptions.filter((ins)=>ins.id!=id)]
}
let deleteInscriptions= pureDeleteFonction(12)
console.log('----pureDeleteFonction-------')
console.log(deleteInscriptions)
console.log(inscriptions)





//modifier un élément d'un array
const notes=[
{id:10,module:'Algorithme',note:15},
{id:10,module:'POO',note:17},
{id:11,module:'Algorithme',note:16},
{id:11,module:'POO',note:14},
];
//pure fonction modification
function pureUpdateNote(id,module,note){
const updatednotes= [...notes.filter(note=> !(note.id===id &&
note.module===module)),{id:id,module:module,note:note}]
return updatednotes;
}
console.log("----pureUpdateNote-------")
console.log(pureUpdateNote(10,'POO',18))
console.log(notes)





//changer un objet
personne={id:10,nom:'Rami'}
//changer un objet en utilisant pure fonction
function addAge(age){
let pers= {...personne,age:age}
return pers;
}
console.log('changer personne')
console.log(addAge(33))
console.log(personne)


