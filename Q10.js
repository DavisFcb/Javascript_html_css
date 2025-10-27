const regex = /^\/(?:sitespect-blog(?:\?abc|\/[12])?|library-item)$/;

const testStrings = [
    "/sitespect-blog?abc",    
    "/sitespect-blog/1",      
    "/sitespect-blog/2",      
    "/library-item"       
];

testStrings.forEach(str => {
    console.log(`"${str}" -> ${regex.test(str) ? 'MATCH' : 'NO MATCH'}`);
});