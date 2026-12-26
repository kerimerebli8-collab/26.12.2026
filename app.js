function printPositives(a) {
    a.forEach(function(x) {
        if (x > 0) {
            console.log(x);
        }
    });
}

printPositives([2, 3, -2, 0, -1]);