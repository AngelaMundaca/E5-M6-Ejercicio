const yargs = require('yargs');

yargs
    .command(
        'crear',
        'Crea una nueva tarea',
        {
            titulo: {
                describe: 'El título de la tarea',
                demandOption: true,
                type: 'string'
            }
        },
        (argv) => {
            try {
                console.log('Tarea creada:', argv.titulo);
            } catch (error) {
                console.log('Error inesperado');
            }
        }
    )
    .parse();