import {fireEvent, render,screen} from '@testing-library/react';
import Login from '../login';
jest.useFakeTimers();

test('testing login component loaded',()=>{ 
    //steps for test
    render(<Login/>);
     const heading = screen.getByText(/login/i);
    expect(heading).toBeInTheDocument();})
test('testing email and password are empty',()=>{
    render(<Login/>);
     expect(screen.queryByPlaceholderText('Email')).toHaveValue("");
     expect(screen.queryByPlaceholderText('password')).toHaveValue("");
    })
test('testing signin',()=>{
    render(<Login/>);
    expect(screen.getByRole('button',{name:/Signin/i})).toBeInTheDocument();
})
test('testing loading ..',()=>{
    render(<Login/>);
  const signIn=(screen.getByRole('button',{name:/Signin/i}));
  fireEvent.click(signIn);
  expect(screen.getByText(/Loading..../i)).toBeInTheDocument();
})
test('testing after getting the crt credential and checking the command loged in successfuly',async ()=>{
    render(<Login/>);
    const emailInput=screen.getByPlaceholderText(/Email/i);
    const passwordInput =screen.getByPlaceholderText(/password/i);
    const signIn=screen.getByRole('button',{name:/Signin/i});
    fireEvent.change(emailInput,{target:{value:'abi@gmail.com'}});
    fireEvent.change(passwordInput,{target:{value:'aaa@1234'}});
    fireEvent.click(signIn);
    expect(screen.getByText(/Loading..../i)).toBeInTheDocument();
   jest.runAllTimers();
    const successmsg=await screen.findByText(/Successfully logged in/i)
    expect (successmsg).toBeInTheDocument();



});
test('testing after gtting the wrg credential and checking the command invalid credential',async ()=>{
    render(<Login/>);
    const emailInput =screen.getByPlaceholderText(/Email/i);
    const passwordInput =screen .getByPlaceholderText(/password/i);
    const signIn=screen.getByRole('button',{name:/Signin/i});
    fireEvent.change(emailInput,{target:{value:'wrong@mail.com'}})
    fireEvent.change(passwordInput,{target:{value:'wrongpassword'}})
    fireEvent.click(signIn);
    
    expect (screen.getByText(/Loading.../i)).toBeInTheDocument();
    jest.runAllTimers();
    const failedmsg= await screen.findByText(/Invalid credencials/i)
    expect(failedmsg).toBeInTheDocument

})

