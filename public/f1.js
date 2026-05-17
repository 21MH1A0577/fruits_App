const loadItems = async () => {
  const imgData=document.querySelector('#img-data');
  imgData.classList.add('imgData');
  const imgPath=document.createElement('input');
  imgPath.setAttribute('type','file');
  imgPath.textContent='Upload Img';
  imgPath.classList.add('UploadImg')

  const itemName=document.createElement('input');
  itemName.setAttribute('placeholder','Enter your Item Here...!');

  const itemsAvailable=document.createElement('input');
  itemsAvailable.setAttribute('type','number');
  itemsAvailable.setAttribute('placeHolder','Enter The Available Iems Here...!');
  const itemsCost=document.createElement('input');
  itemsCost.setAttribute('type','number');
  itemsCost.setAttribute('placeHolder','Enter The cost Here...!')
  const Add=document.createElement('button');
  Add.textContent="Add";
  Add.classList.add('Add');
  Add.addEventListener('click',async()=>{
    const itemPath =imgPath.value;
    const imgName=itemName.value;
    const imgAvailableItems=itemsAvailable.value;
    const imgCost=itemsCost.value;
    console.log(itemPath,imgName,imgAvailableItems,imgCost);
    if(!itemPath || !imgName || !imgAvailableItems || !imgCost){
      alert("enter all the fields");
    }
    const response=await fetch("http://localhost:3000/order",{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
      },
      body: JSON.stringify({
        img: itemPath,
        name: imgName,
        availableItems: imgAvailableItems,
        cost: imgCost,
      }),
    })
    const data = await response.json();
    console.log(data);
    if(data.success){
      alert(data.message);
      window.location.reload();
    }

  })

  const res = await fetch('http://localhost:3000/order');
  const Data = await res.json();
  const div1 = document.querySelector('#div1');
  const container = document.querySelector('#img-container');
  Data.forEach((item) => {
    const div = document.createElement('div');
    div.innerHTML = `
      <img src="${item.img}" class="item-img" />
      <h2>${item.name}</h2>
      <h3 class="available">ItemsLeft: ${item.availableItems}</h3>
      <h3>Cost: ${item.cost} Rs/-</h3>
    `;
    const available = div.querySelector('.available');
    const addBtn = document.createElement('button');
    addBtn.textContent = '➕';
    addBtn.classList.add('addBtn');
    const span = document.createElement('span');
    span.textContent = 0;
    span.classList.add('span');
    const subBtn = document.createElement('button');
    subBtn.textContent = '🗑️';
    subBtn.classList.add('subBtn');
    const buy = document.createElement('button');
    buy.textContent = 'Buy';
    buy.classList.add('buy');
    addBtn.addEventListener('click', () => {
      if (item.availableItems <= 0) {
        alert('out of stock');
        return;
      }
      item.availableItems -= 1;
      span.textContent = parseInt(span.textContent) + 1;
      available.textContent = `Available Items: ${item.availableItems}`;
      console.log(span.textContent);
    });
    subBtn.addEventListener('click', () => {
      if (parseInt(span.textContent) > 0) {
        item.availableItems += 1;
        span.textContent = parseInt(span.textContent) - 1;
        available.textContent = `Available Items: ${item.availableItems}`;
      }
    });
    buy.addEventListener('click', () => {
      const quan = parseInt(span.textContent);
      if (quan === 0) {
        alert('please increase the quantity');
      } else {
        const popUp=document.createElement('div');
        popUp.classList.add('popUp');
        //console.log(popUp);
        const inp=document.createElement('input');
        inp.setAttribute('placeholder',"enter Your Id here..!")
        inp.setAttribute('type','number');
        inp.textContent="vanitha";
        inp.classList.add('inp');
        console.log(inp.value);
        const click=document.createElement('button');
        click.textContent="Proceed";
        click.classList.add('click');
        const para=document.createElement('p');
        para.classList.add('para');
        click.addEventListener('click', async () => {
          // const enterId = Number(prompt('enter Your valid Id Here...'));
          const enterId=Number(inp.value);
          console.log(enterId);
          console.log(enterId);
          if (!enterId) {
            alert('invalid ID');
            return;
          }
          const res = await fetch('http://localhost:3000/orders', {
            method: 'POST',
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              usersId: enterId,
            }),
          });
          const data = await res.json();
          console.log(data);
          if (data.success) {
            para.textContent=data.message;
            const updatedRes = await fetch(
              `http://localhost:3000/orders/${item.id}`,
              {
                method: 'PUT',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  updatedQun: item.availableItems,
                }),
              },
            );
            const updateData = await updatedRes.json();
            console.log(updateData);
            console.log('redirecting');
            window.location.href = 'f1.html';
          } else {
            alert(data.message);
          }
        });
        const oldClick=popUp.querySelector('.click');
        if(oldClick) oldClick.remove();
        const close=document.createElement('button');
        close.textContent="X";
        close.classList.add('close');
        close.addEventListener('click',()=>{
          popUp.remove();
        })

        const totalBill = document.createElement('p');
        totalBill.classList.add('total');
        totalBill.textContent = `Total Amount : ${quan * item.cost} Rs/-`;
        const oldTotal = div.querySelector('.total');
        if (oldTotal) oldTotal.remove();
        div.appendChild(totalBill);
        div.append(popUp);
        popUp.append(inp,click,close,para);
      }
    });
    imgData.append(div);
    imgData.append(imgPath,itemName,itemsAvailable,itemsCost,Add);
    div.append(addBtn, span, subBtn, buy);
    div1.appendChild(div);
  });
  container.appendChild(div1);
};
loadItems();
