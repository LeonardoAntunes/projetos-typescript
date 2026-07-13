export default class inteiroMatematico{
    private n:number;
    private divisores: number[] = [];

    public constructor(n: number){
        this.n = Math.abs(n);
    }

    public getN(): number{
        return Math.abs(this.n)
    }

    public setN(n: number): void{
        this.n = Math.abs(n)
    }
    
    public numeroDivisoresFor(): number[]{
        for (let i=1; i <= this.n / 2; i++){
            if (this.n % i == 0)
                this.divisores.push(i);
        } 
        this.divisores.push(this.n);
        return this.divisores;
    }

}