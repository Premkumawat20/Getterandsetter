import { LightningElement,api  } from 'lwc';

export default class GetSetChild extends LightningElement {
    person
    @api
    get details(){
         return this.person
    }

    set details(data){
        let age=parseInt(data.Age)+1
        console.log(age);
        console.log(typeof(age))
        this.person={...data,Age:age}
    }


}