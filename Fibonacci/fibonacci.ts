export default class inteiroMatematico{
    public n:number;
    private sequencia: number[] = [1, 1];

    constructor(n: number){
        this.n = Math.abs(n)
    }

    public getN(): number{
        return Math.abs(this.n)
    }

    public setN(n: number): void{
        this.n = Math.abs(n)
    }

    public fibonacci(): number[]{
        if(this.n == 0)
            return [ ];

        let soma: number = 0;
        for (let i = 3; i <= this.n; i++){
            soma = this.sequencia[this.sequencia.length - 2] + this.sequencia[this.sequencia.length-1],
            this.sequencia.push(soma);
        }   
        return this.sequencia
    }
}