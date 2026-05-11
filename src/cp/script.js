const args = process.argv.slice(2);

if (args.length === 0) {
    console.log('No arguments passed');
} else {
    console.log(args.join(' '));
}