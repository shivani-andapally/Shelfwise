import { Injectable } from '@angular/core';
import { Productmodel } from './productmodel';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Product {
  productlist:Productmodel[]=[
    {
      productId:"1",
      productName:"Atomic Habits",
      productDescription:"",
      productCategory:"Educational",
      productPrice:"779",
      productImage:"https://img.bookchor.com/images/cover/bc/9781847943910_17315782150.jpg"
    },
    {
      productId:"2",
      productName:"How To Talk To Anyone",
      productDescription:"Non-Fiction",
      productCategory:"Non-Fiction",
      productPrice:"259",
      productImage:"https://img.bookchor.com/images/cover/583/9780007272617.jpg"
    },
    {
      productId:"3",
      productName:"48 Laws Of Power",
      productDescription:"Non-Fiction",
      productCategory:"Non-Fiction",
      productPrice:"649",
      productImage:"https://img.bookchor.com/images/cover/589/9781861972781.jpg"
    },
    {
      productId:"4",
      productName:"रिच डैड पुअर डैड",
      productDescription:"Non-Fiction",
      productCategory:"Non-Fiction",
      productPrice:"387",
      productImage:"https://img.bookchor.com/images/cover/bc/9788186775219_17192255130.jpg"
    },
    {
      productId:"5",
      productName:"Mindset",
      productDescription:"Non-Fiction",
      productCategory:"Non-Fiction",
      productPrice:"259",
      productImage:"https://img.bookchor.com/images/cover/bc/9781780332000_17193000100.jpg"
    },
    {
      productId:"6",
      productName:"Men Are From Mars, Women Are From Venus",
      productDescription:"Non-Fiction",
      productCategory:"Non-Fiction",
      productPrice:"175",
      productImage:"https://img.bookchor.com/images/cover/570/9788172235031.jpg"
    },
    {
      productId:"7",
      productName:"Magic",
      productDescription:"Non-Fiction",
      productCategory:"Non-Fiction",
      productPrice:"324",
      productImage:"https://img.bookchor.com/images/cover/570/9781849838399.jpg"
    },
    {
      productId:"8",
      productName:"Who Moved My Cheese",
      productDescription:"Non-Fiction",
      productCategory:"Non-Fiction",
      productPrice:"115",
      productImage:"https://img.bookchor.com/images/cover/572/9780091816971.jpg"
    },
    {
      productId:"9",
      productName:"Never Split the Difference: Negotiating as if Your Life Depended on It",
      productDescription:"Non-Fiction",
      productCategory:"Non-Fiction",
      productPrice:"454",
      productImage:"https://img.bookchor.com/images/cover/bc/9781847941497.jpg"
    },
    {
      productId:"10",
      productName:"रहस्य",
      productDescription:"",
      productCategory:"Non-Fiction",
      productPrice:"210",
      productImage:"https://img.bookchor.com/images/cover/584/9788183220941.jpg"
    },
    {
      productId:"11",
      productName:"Lonely Planet India",
      productDescription:"",
      productCategory:"Non-Fiction",
      productPrice:"1425",
      productImage:"https://img.bookchor.com/images/cover/587/9781743216767.jpg"
    },
    {
      productId:"12",
      productName:"The Alchemist",
      productDescription:"",
      productCategory:"Non-Fiction",
      productPrice:"259",
      productImage:"https://img.bookchor.com/images/cover/bc/9788172234980.jpg"
    },
    {
      productId:"13",
      productName:"Outliers",
      productDescription:"",
      productCategory:"Non-Fiction",
      productPrice:"454",
      productImage:"https://img.bookchor.com/images/cover/388/9780141036250.jpg"
    },
    {
      productId:"14",
      productName:"Unsafe Thinking: How to be Creative and Bold When You Need It Most",
      productDescription:"",
      productCategory:"Non-Fiction",
      productPrice:"559",
      productImage:"https://img.bookchor.com/images/cover/681/9781847942104.jpg"
    },
    {
      productId:"15",
      productName:"Dont Lose Your Mind, Lose Your Weight",
      productDescription:"",
      productCategory:"Non-Fiction",
      productPrice:"130",
      productImage:"https://img.bookchor.com/images/cover/591/9788184001051.jpg"
    },
    {
      productId:"16",
      productName:"Reel World: On Location In Kollywood",
      productDescription:"",
      productCategory:"Non-Fiction",
      productPrice:"180",
      productImage:"https://img.bookchor.com/images/cover/647/9780143428862.jpg"
    },
    {
      productId:"17",
      productName:"Invisible Women",
      productDescription:"",
      productCategory:"Non-Fiction",
      productPrice:"527",
      productImage:"https://img.bookchor.com/images/cover/bc/9781784706289_17523064640.jpg"
    },
    {
      productId:"18",
      productName:"Playing It My Way",
      productDescription:"",
      productCategory:"Non-Fiction",
      productPrice:"300",
      productImage:"https://img.bookchor.com/images/cover/588/9781473605206.jpg"
    },
    {
      productId:"19",
      productName:"Snow",
      productDescription:"",
      productCategory:"Fiction",
      productPrice:"389",
      productImage:"https://img.bookchor.com/images/cover/166/9780571218318.jpg"
    },
    {
      productId:"20",
      productName:"It Starts With Us",
      productDescription:"",
      productCategory:"Fiction",
      productPrice:"365",
      productImage:"https://img.bookchor.com/images/cover/bc/9781398518179_16613358460.jpg"
    },
    {
      productId:"21",
      productName:"It Ends With Us",
      productDescription:"",
      productCategory:"Fiction",
      productPrice:"324",
      productImage:"https://img.bookchor.com/images/cover/591/9781501110368.jpg"
    },
    {
      productId:"22",
      productName:"Island of the Day Before",
      productDescription:"",
      productCategory:"Fiction",
      productPrice:"180",
      productImage:"https://img.bookchor.com/images/cover/573/9780749396664.jpg"
    },
    {
      productId:"23",
      productName:"The Fault In Our Stars",
      productDescription:"",
      productCategory:"books",
      productPrice:"158",
      productImage:"https://img.bookchor.com/images/cover/bc/9780141345659.jpg"
    },
    {
      productId:"24",
      productName:"The Witch of Portobello",
      productDescription:"",
      productCategory:"Fiction",
      productPrice:"180",
      productImage:"https://img.bookchor.com/images/cover/570/9780007257447.jpg"
    },
    {
      productId:"25",
      productName:"The Book Thief",
      productDescription:"",
      productCategory:"Fiction",
      productPrice:"216",
      productImage:"https://img.bookchor.com/images/cover/572/9780552773898.jpg"
    },
    {
      productId:"26",
      productName:"The Yard",
      productDescription:"",
      productCategory:"Fiction",
      productPrice:"178",
      productImage:"https://img.bookchor.com/images/cover/590/9789385755088.jpg"
    },
    {
      productId:"27",
      productName:"Cuckoos Calling",
      productDescription:"",
      productCategory:"",
      productPrice:"150",
      productImage:"https://img.bookchor.com/images/cover/576/9781408704004.jpg"
    },
    {
      productId:"28",
      productName:"Looking For Alaska",
      productDescription:"",
      productCategory:"Fiction",
      productPrice:"180",
      productImage:"https://img.bookchor.com/images/cover/582/9780007523160.jpg"
    },
    {
      productId:"29",
      productName:"The Fault In Our Stars",
      productDescription:"",
      productCategory:"Fiction",
      productPrice:"158",
      productImage:"https://img.bookchor.com/images/cover/bc/9780141345659.jpg"
    },
    {
      productId:"30",
      productName:"The Kite Runner",
      productDescription:"",
      productCategory:"Fiction",
      productPrice:"210",
      productImage:"https://img.bookchor.com/images/cover/568/9780747566533.jpg"
    },
    {
      productId:"31",
      productName:"Stories for Girls",
      productDescription:"",
      productCategory:"child",
      productPrice:"230",
      productImage:"https://img.bookchor.com/images/cover/671/9781848171343.jpg"
    },
    {
      productId:"32",
      productName:"Hey Diddle Diddle",
      productDescription:"",
      productCategory:"child",
      productPrice:"175",
      productImage:"https://img.bookchor.com/images/cover/bc/9781839035296.jpg"
    },
    {
      productId:"33",
      productName:"The Ladybird Book Of Tables And Other Measures",
      productDescription:"",
      productCategory:"child",
      productPrice:"49",
      productImage:"https://img.bookchor.com/images/cover/bc/9780721406633_16926803430.jpg"
    },
    {
      productId:"34",
      productName:"Im a Big Brother",
      productDescription:"",
      productCategory:"child",
      productPrice:"190",
      productImage:"https://img.bookchor.com/images/cover/601/9780061900655.jpg"
    },
    {
      productId:"35",
      productName:"That\s Not My Angel...",
      productDescription:"",
      productCategory:"child",
      productPrice:"160",
      productImage:"https://img.bookchor.com/images/cover/753/9781409551485.jpg"
    },
    {
      productId:"36",
      productName:"reindeers first flight",
      productDescription:"",
      productCategory:"child",
      productPrice:"99",
      productImage:"https://img.bookchor.com/images/cover/705/9781784408534.jpg"
    },
    {
      productId:"37",
      productName:"Jack and jill ( Sound book)",
      productDescription:"",
      productCategory:"child",
      productPrice:"175",
      productImage:"https://img.bookchor.com/images/cover/bc/9781839039010.jpg"
    },
    {
      productId:"38",
      productName:"Under the Sea",
      productDescription:"",
      productCategory:"child",
      productPrice:"455",
      productImage:"https://img.bookchor.com/images/cover/665/9780746096383.jpg"
    },
    {
      productId:"39",
      productName:"Psychology",
      productDescription:"",
      productCategory:"Educational",
      productPrice:"746",
      productImage:"https://img.bookchor.com/images/cover/bc/9788190712989%20%20%20%20_16756745450.jpg"
    },
    {
      productId:"40",
      productName:"Marketing",
      productDescription:"",
      productCategory:"Educational",
      productPrice:"2919",
      productImage:"https://img.bookchor.com/images/cover.jpg"
    },
    {
      productId:"41",
      productName:"Educational Technology",
      productDescription:"",
      productCategory:"Educational",
      productPrice:"638",
      productImage:"https://img.bookchor.com/images/cover/bc/9788190712965%20%20%20%20_16756745870.jpg"
    },
    {
      productId:"42",
      productName:"TAKING SIDES",
      productDescription:"",
      productCategory:"Educational",
      productPrice:"2163",
      productImage:"https://img.bookchor.com/images/cover/bc/9780072410334_16522619530.jpeg"
    },
    {
      productId:"43",
      productName:"Educational Opportunities In Abroad",
      productDescription:"",
      productCategory:"Educational",
      productPrice:"656",
      productImage:"https://img.bookchor.com/images/cover/244/9788178350028.jpg"
    },
    {
      productId:"44",
      productName:"Essentials Of Educational Psychology",
      productDescription:"",
      productCategory:"Educational",
      productPrice:"521",
      productImage:"https://img.bookchor.com/images/cover/302/9788120330559.jpg"
    },
    {
      productId:"45",
      productName:"Ramayanam",
      productDescription:"",
      productCategory:"religious",
      productPrice:"329",
      productImage:"https://img.bookchor.com/images/cover/bc/9789365696417.jpg"
    },
    {
      productId:"46",
      productName:"Mahabharat",
      productDescription:"",
      productCategory:"religious",
      productPrice:"995",
      productImage:"https://img.bookchor.com/images/cover/bc/9788171782215_1.jpg"
    },
    {
      productId:"47",
      productName:"MAHABHARAT (H)",
      productDescription:"",
      productCategory:"religious",
      productPrice:"399",
      productImage:"https://img.bookchor.com/images/cover/bc/9780143449850_17193843110.jpg"
    },
    {
      productId:"48",
      productName:"Vishnu",
      productDescription:"",
      productCategory:"religious",
      productPrice:"225",
      productImage:"https://img.bookchor.com/images/cover/652/9788129147370.jpg"
    },
    {
      productId:"49",
      productName:"Mythology of Vishnu and His Incarnations",
      productDescription:"",
      productCategory:"religious",
      productPrice:"518",
      productImage:"https://img.bookchor.com/images/cover/653/9788121210164.jpg"
    },
    {
      productId:"50",
      productName:"Shiva Sutras",
      productDescription:"",
      productCategory:"religious",
      productPrice:"271",
      productImage:"https://img.bookchor.com/images/cover/205/9788179929797.jpg"
    },
    {
      productId:"51",
      productName:"Bal Krishna",
      productDescription:"",
      productCategory:"religious",
      productPrice:"276",
      productImage:"https://img.bookchor.com/images/cover/648/9789383110872.jpg"
    },
    {
      productId:"52",
      productName:"Narasimha: The Mahaavatar Trilogy Book 1",
      productDescription:"",
      productCategory:"religious",
      productPrice:"271",
      productImage:"https://img.bookchor.com/images/cover/741/9789353570767.jpg"
    },
    {
      productId:"53",
      productName:"cook book",
      productDescription:"",
      productCategory:"comic",
      productPrice:"672",
      productImage:"https://img.bookchor.com/images/cover/767/9781405316361.jpg"
    },
    {
      productId:"54",
      productName:"Art For Beginners",
      productDescription:"",
      productCategory:"comic",
      productPrice:"538",
      productImage:"https://img.bookchor.com/images/cover/301/9788125019152.jpg"
    },
    {
      productId:"55",
      productName:"Cat Kid Comic Club",
      productDescription:"",
      productCategory:"comic",
      productPrice:"468",
      productImage:"https://img.bookchor.com/images/cover/bc/9789390189335.jpg"
    },
    {
      productId:"56",
      productName:"The Comic Teachings Of Mulla Nasruddin And Other Treasures",
      productDescription:"",
      productCategory:"comic",
      productPrice:"271",
      productImage:"https://img.bookchor.com/images/cover/599/9788184956856.jpg"
    },
    {
      productId:"57",
      productName:"Poetry Please!",
      productDescription:"",
      productCategory:"comic",
      productPrice:"74",
      productImage:"https://img.bookchor.com/images/cover/163/9780460878241.jpg"
    },
    {
      productId:"58",
      productName:"Mindfulness Journal",
      productDescription:"",
      productCategory:"comic",
      productPrice:"442",
      productImage:"https://img.bookchor.com/images/cover/571/9780752265605.jpg"
    },
    {
      productId:"59",
      productName:"Literary Theory: An Anthology (Blackwell Anthologies)",
      productDescription:"",
      productCategory:"comic",
      productPrice:"4826",
      productImage:"https://img.bookchor.com/images/cover/653/9781118707852.jpg"
    },
    {
      productId:"60",
      productName:"How to Cook That",
      productDescription:"",
      productCategory:"comic",
      productPrice:"562",
      productImage:"https://img.bookchor.com/images/cover/bc/9781642505788.jpg"
    },
    {
      productId:"61",
      productName:"Tibetan Art",
      productDescription:"",
      productCategory:"comic",
      productPrice:"85",
      productImage:"https://img.bookchor.com/images/cover/299/9788189738303.jpg"
    },
    {
      productId:"62",
      productName:"MAKING MANGA",
      productDescription:"",
      productCategory:"comic",
      productPrice:"618",
      productImage:"https://img.bookchor.com/images/cover/bc/97807603899281753761544.jpg"
    },
    {
      productId:"63",
      productName:"Step by step Manga",
      productDescription:"",
      productCategory:"comic",
      productPrice:"99",
      productImage:"https://img.bookchor.com/images/cover/560/9780439677066.jpg"
    },
    {
      productId:"64",
      productName:"Sleeping Murder",
      productDescription:"",
      productCategory:"",
      productPrice:"206",
      productImage:"https://img.bookchor.com/images/cover/568/9780006165330.jpg"
    },
    {
      productId:"65",
      productName:"Angels And Demons",
      productDescription:"",
      productCategory:"",
      productPrice:"95",
      productImage:"https://img.bookchor.com/images/cover/570/9780552150736.jpg"
    },
    {
      productId:"66",
      productName:"The Boys From Biloxi (SA And ANZ Only): The New Gripping Thriller From Bestselling Author John Grisham",
      productDescription:"",
      productCategory:"",
      productPrice:"549",
      productImage:"https://img.bookchor.com/images/cover/bc/9781399702751_16697919190.jpg"
    },
    {
      productId:"67",
      productName:"Crescent Dawn",
      productDescription:"",
      productCategory:"",
      productPrice:"390",
      productImage:"https://img.bookchor.com/images/cover/576/9780718157401.jpg"
    },
    {
      productId:"68",
      productName:"An Officer and a Spy",
      productDescription:"",
      productCategory:"Educational",
      productPrice:"410",
      productImage:"https://img.bookchor.com/images/cover/764/9780091944551.jpg"
    },


];

  getProducts(){
      return of(this.productlist);
  }
  addProducts(proobj:Productmodel){
    
    let ob=new Productmodel(); 
    let prokeys=Object.keys(proobj);
    let obkeys=Object.keys(ob) 
    if(obkeys.every(k=>prokeys.includes(k))) 
    {
      this.productlist.push(proobj);
    return "product added successfully";
    }
    else{
      return "something went wrong"
    }
  }

  

  deleteProduct(pid:any){
    const index=this.productlist.findIndex((e)=>e.productId==pid);
    if(index!=-1){
      this.productlist.splice(index,1);
      return "deleted successfully"
    }
    else{
      return "something went wrong"
    }
  }

  updateProduct(obj:any){
    const index=this.productlist.findIndex((e)=>e.productId==obj.productId);
    this.productlist.splice(index,1,obj);
    return "product updated"
  }

  getProductById(pid:any){
    return this.productlist.find(e=>e.productId==pid);
  }
  getproductLength(){
      return this.productlist.length;

}
}
