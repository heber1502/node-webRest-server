import { Request, Response } from 'express';


const todos = [
                { id:1, text: 'Buy milk', completedAt: new Date() },
                { id:2, text: 'Walk the dog', completedAt: null },
                { id:3, text: 'Do homework', completedAt: new Date() },
            ];


export class TodosController {

    //* DI dependencies injection
    constructor() {}

    public getTodos = (req:Request, res:Response) => {
            return res.json(todos);
        }

    public getTodoById = (req:Request, res:Response) => {
        const id = +req.params.id; // Es como colocar con Number(req.params.id)
        if ( isNaN( id ) ) {
            return res.status(400).json({ message: 'Invalid id' });
        }
        const todo = todos.find(t => t.id === id);

         ( todo )
            ? res.json( todo )
            : res.status(404).json({ message: `Todo with id ${ id } not found` });  
    };

    public createTodo = (req:Request, res:Response) => {

        const { text } = req.body;
        if ( !text ) return res.status(400).json({ message: 'Text property is required' });

        const newTodo = {
            id: todos.length + 1,
            text: text,
            completedAt: null
        }

        todos.push( newTodo );
        res.json( newTodo );

};


    public updateTodo = (req:Request, res:Response) => {
        
        const id = +req.params.id;
         if ( !id ) return res.status(400).json({ message: 'Text property is required' });
        
         const todo = todos.find(t => t.id === id);
        if ( !todo ) return res.status(404).json({ message: `Todo with id ${ id } not found` });

        const { text, completedAt } = req.body;
        if (!text ) return res.status(400).json({ message: 'Text property is required' });

        todo.text = text || todo.text;
        ( completedAt === 'null')
        ? todo.completedAt = null
        : todo. completedAt = new Date( completedAt  || todo.completedAt );
        //! OJO , referencia
        // todos.forEach( (t, index) => {
        //     if ( t.id === id ) {
        //         todos[index] = todo;
        //     }
        // });


        res.json( todo );
    }

    public deleteTodo = (req:Request, res:Response) => {
        const id = +req.params.id;
         if ( isNaN( id ) ) return res.status(400).json({ message: 'Invalid id' });

         const todo = todos.find(t => t.id === id);
        if ( !todo ) return res.status(404).json({ message: `Todo with id ${ id } not found` });

        todos.splice( todos.indexOf( todo ), 1);

        res.json( todo )

    }
}