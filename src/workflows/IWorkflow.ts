interface IWorkflow<T> {
    execute: (args: T) => Promise<void>
}

export { type IWorkflow }
