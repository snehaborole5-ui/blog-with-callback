const cl = console.log;

const blogForm = document.getElementById('blogForm');
const titleControl = document.getElementById('title');
const contentControl = document.getElementById('content');
const blogsList = document.getElementById('blogsList');

let blogsArr = [
    {
        title : 'ES6',
        content : 'ES6 is the 6th edition of the ECMAScript standard. It was released in 2015 and introduced many new features to JavaScript, including arrow functions, classes, modules, and more.'
    },
    {
        title : 'Promises & Async-Await',
        content : 'Promises and Async-Await are modern JavaScript features that make handling asynchronous operations easier and more readable. They provide a cleaner way to work with asynchronous code compared to traditional callback-based approaches.'
    }
]

function onBlogSubmit(eve){
    eve.preventDefault();
    let NEW_BLOG = {
        title: titleControl.value,
        content: contentControl.value
    }
    cl(NEW_BLOG);
    addBlog(NEW_BLOG);
}

function addBlog(newBlog){
    // API CALL >> Async js (non-blocking)
    setTimeout(() => {
        let success = Math.random() < 0.5 ? true : false;
        if(success){
           blogsArr.unshift(newBlog);
                 fetchBlogs();
              cl(`New Blog Created Successfully!!!`)
              Swal.fire({
                 icon: 'success',
                text: 'New Blog Created Successfully!!!',
                timer : 3000
              })
              blogForm.reset();
        
            }else{
                cl(`Something went wrong while creating the new blog!!!`)
                Swal.fire({
                    icon: 'error',
                    text: 'Something went wrong while creating the new blog!!!',
                    timer : 3000
                })
            }
    }, 700)

}

function fetchBlogs(){
    // API CALL >> Async js (non-blocking)
    setTimeout(() => {
        let success = true;        
        if(success){
        let data = blogsArr;
        cl(`Blogs Fetched Successfully!!!`)

        // Templating
        let result = '';
        data.forEach(blog => {
            result += `<li class="list-group-item">
                            <h5 class= "text-primary">${blog.title}</h5>
                            <p class="mb-0 text-muted">${blog.content}</p>
                        </li>`
        });
        blogsList.innerHTML = result;
        
        }
    }, 400)
}


blogForm.addEventListener('submit', onBlogSubmit)