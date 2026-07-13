export default class MatrizAleatoria{
    public matriz: number [][];
    public readonly linhas: number;
    public readonly colunas: number;

    constructor(linhas: number, colunas: number){
        this.matriz = [];
        this.linhas = linhas;
        this.colunas = colunas;

        for(let i=0; i < this.linhas; i++){
            this.matriz[i] = []

            for(let j = 0; j < this.colunas; j++){
                this.matriz[i][j] = (Math.ceil(Math.random() * 100));
            }
        }
    }

    public toString(): string{
        let resultado: string = "";

        for(let i = 0; i < this.linhas; i++){
            for(let j = 0; j < this.colunas; j++)
            resultado += this.matriz[i][j] + "\t";
        // \t é uma tabulação

        resultado += "\n";
        
        }
        return resultado;
    }

    public somaLinhaColuna(): void{
        for(let i = 0; i < this.linhas; i++)
            for(let j = 0; j < this.colunas; j++)
               this.matriz[i][j] = i+j;
    }

    public multiplicaPor(n: number): void{
        for(let i = 0; i < this.linhas; i++)
            for(let j = 0; j < this.colunas; j++)
                this.matriz[i][j] *= n;
    }

    public somaCom(n: number[][]): number[][]{
        let resultado: number[][] = [];

        for (let i = 0; i < this.linhas; i++)
            resultado[i] = [];

        for(let i = 0; i < this.linhas; i++){
            for(let j = 0; j < this.colunas; j++)
                resultado[i][j] = this.matriz[i][j] + n[i][j];
        }
        return resultado;
    }

    public binaria(): number[][]{
        let resultado: number[][] = [];

        for(let i = 0; i < this.linhas; i++){
            resultado[i] = [];
            for(let j = 0; j < this.colunas; j++)
                if(this.matriz[i][j] % 2 == 0)
                    resultado[i][j] = 0;
                else   
                    resultado[i][j] = 1;
        }
        return resultado;
    }

    public isQuadrada(): boolean{
        return (this.linhas == this.colunas);
    }

    public diagonalPrincipal(): number[] {
        let resultado: number[] = [];
        
        if (this.isQuadrada())
            for (let i = 0; i < this.linhas; i++){
                resultado[i] = this.matriz[i][i]; 
        }
        return resultado
    }

    public diagonalSecundaria(): number[] {
        let resultado: number[] = [];
        
        if (this.isQuadrada())
            for (let i = 0; i < this.linhas; i++){
                resultado[i] = this.matriz[i][this.linhas-1-i]; 
        }
        return resultado
    }

    public trianguloSuperiorPrincipal(): string{
        let aux: string = '';
        for(let i = 0; i < this.linhas; i++){
            for(let j = i + 1; j < this.colunas; j++)
                aux += this.matriz[i][j] + "\n"
        }
        return aux
    }

    public trianguloInferiorPrincipal(): string{
        let aux: string = '';
        for(let i = 0; i < this.linhas; i++){
            for(let j = 0; j < this.colunas; j++)
                aux += this.matriz[i][j] + "\n"
        }
        return aux
    }

    public matrizTransposta(): number[][] {
        let resultado: number[][] = [];

        for(let i = 0; i < this.colunas; i++){
            resultado[i] = [];
        }

        for(let i = 0; i < this.linhas; i++){
            for(let j = 0; j < this.colunas; j++)
                resultado[j][i] = this.matriz[i][j] 
        }

        return resultado
    } 

    public pontaCabeca(): number[][] {
    for (let i = 0; i < Math.floor(this.linhas / 2); i++){
        for (let j = 0; j < this.colunas; j++) {
            let aux = this.matriz[i][j];
            this.matriz[i][j] = this.matriz[this.linhas - 1 - i][j];
            this.matriz[this.linhas - 1 - i][j] = aux;
            }
        } 
        return this.matriz;
    }
}