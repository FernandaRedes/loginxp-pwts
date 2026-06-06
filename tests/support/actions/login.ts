import { expect, Locator, type Page } from '@playwright/test'

//A interface modela o tipo de dado
export interface Account {
    username: string
    password: string
}

//Ts precisa passar a tipagem de dados
export class Login {

    //Preciso declarar a propriedade dentro da classe
    page: Page

    constructor(page: Page) {
        this.page = page
    }

    async submit(account: Account) {
        await this.page.goto('/')
        await this.page.getByRole('textbox', { name: 'nome de usuário' }).fill(account.username)
        await this.page.getByRole('textbox', { name: 'senha secreta' }).fill(account.password)
        await this.page.getByRole('button', { name: 'Entrar' }).click()
    }

    //Definir o tipo locator pq retorna a função locator
    //Promessa de devolver o tipo locator
    async getPopupContent(): Promise<Locator> {
        return this.page.locator('#swal2-html-container')
    }

    //Não precisa passar nenhum tipo pq vai resolver tudo aqui dentro e não vai devolver nada
    //Recebe um argumento para conferir a mensagem
    async assertToast(expectText: string) {
         const toast = this.page.getByRole('status')
        await expect(toast).toContainText(expectText)
        //Pega o toast
        await toast.screenshot()
    }
}