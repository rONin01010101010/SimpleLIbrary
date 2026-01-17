const myLibrary = [];
const form = document.getElementById("libform")
const show = document.getElementById("show")
const cardCon = document.getElementById("card container")
show.addEventListener('click' , function(){
    if(form.style.display === 'none' || form.style.display === ''){
        form.style.display = 'block';
    } else {
        form.style.display = 'none';
    }
})
class Book {
    constructor(id,title, author,genre) {
        this.id = crypto.randomUUID();
        this.genre = genre;
        this.title = title; 
        this.author = author; 
    }
  get genre() {
    return this.genre;
  }

  get title() {
    return this.title;
  }

  get author() {
    return this.author; 
  }

   set genre(Newgenre) {
     return this.genre = Newgenre;
  }

  set title(newTitle){
    return this.title = newTitle;
  }

  set author(newAuthor){
    return this.author = newAuthor;
  }
}

function addBookToLibrary() {
  for(i = 0; i <= myLibrary.length; i++){
    if(myLibrary[i] == null){
        myLibrary.push(new Book);
    }
    return myLibrary;
  }
} 

function displayLib() {
    for(i = 0; i < myLibrary.length; i++){
        return myLibrary[i];
    }
} 

function addOnCard(){
   const card = document.createElement('div')
   
   const title = document.createElement('h1')
   title.textContent = new Book(title); 

   const author = document.createElement('h2')
   author.textContent = new Book(author)

   const genre = document.createElement('h3')
   genre.textContent = new Book(genre)

   card.append(title,author,genre)
   cardCon.append(card);
}