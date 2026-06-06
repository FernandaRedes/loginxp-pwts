import { test, expect } from '@playwright/test'
import { Account, Login } from './support/actions/login'

let login: Login

test.beforeEach(({page}) => {
  login = new Login(page)
})

test('log in successfully', async ({ page }) => {

  //É como se fosse uma super variável
  const account: Account = {
    username: 'qa',
    password: 'xperience'
  }

  await login.submit(account)

  //O segundo await é para aguardar a promessa do locator 
  await expect(
    await login.getPopupContent()
  ).toContainText('Suas credenciais são válidas :)')
})

test('incorrect password', async ({ page }) => {
  // await page.goto('/')
  // await page.getByRole('textbox', { name: 'nome de usuário' }).fill('qa')
  // await page.getByRole('textbox', { name: 'senha secreta' }).fill('abc123')
  // await page.getByRole('button', { name: 'Entrar' }).click()

  const account: Account = {
    username: 'qa',
    password: 'abc123'
  }

  await login.submit(account)
//  const toast = page.getByRole('status')
//   await expect(toast).toContainText('Oops! Credenciais inválidas :(')
//   //Pega o toast
//   await toast.screenshot()

  await login.assertToast('Oops! Credenciais inválidas :(')
})

//Executa apenas esse teste
// test.only('log in blank', async ({ page }) => {

test('log in blank', async ({ page }) => {
  // await page.goto('/')
  // await page.getByRole('button', { name: 'Entrar' }).click()
  // const toast = page.getByRole('status')
  // await expect(toast).toContainText('Informe o seu nome de usuário!')
  // await toast.screenshot()

  const account: Account = {
    username: '',
    password: ''
  }

  await login.submit(account)
  await login.assertToast('Informe o seu nome de usuário!')
})

test('without password', async ({ page }) => {
  // await page.goto('/')
  // await page.getByRole('textbox', { name: 'nome de usuário' }).fill('qa')
  // await page.getByRole('button', { name: 'Entrar' }).click()
  // const toast = page.getByRole('status')
  // await expect(toast).toContainText('Informe a sua senha secreta!')
  // await toast.screenshot()

  const account: Account = {
    username: 'qa',
    password: ''
  }

  await login.submit(account)
  await login.assertToast('Informe a sua senha secreta!')
})

test('without user', async ({ page }) => {
  // await page.goto('/')

  // await page.getByRole('textbox', { name: 'senha secreta' }).fill('xperience')
  // await page.getByRole('button', { name: 'Entrar' }).click()
  // const toast = page.getByRole('status')
  // await expect(toast).toContainText('Informe o seu nome de usuário!')
  // await toast.screenshot()

  const account: Account = {
    username: '',
    password: 'abc123'
  }

  await login.submit(account)
  await login.assertToast('Informe o seu nome de usuário!')  
})
