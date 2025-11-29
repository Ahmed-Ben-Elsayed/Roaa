function scrollToSection(id){
    var el=document.getElementById(id)
    if(!el) return
    el.scrollIntoView({behavior:'smooth'})
  }
  function handleSignup(e){
    e.preventDefault()
    var name=document.getElementById('name').value.trim()
    var email=document.getElementById('email').value.trim()
    if(!name||!email){
      alert('من فضلك املأ الحقول المطلوبة')
      return false
    }
    alert('شكراً '+name+'! سنرسل تفاصيل الحساب إلى: '+email)
    e.target.reset()
    return false
  }
  function handleContact(e){
    e.preventDefault()
    var name=document.getElementById('cname').value.trim()
    if(!name){
      alert('من فضلك اكتب اسمك')
      return false
    }
    alert('تم استلام رسالتك يا '+name+'، سنتواصل قريباً')
    e.target.reset()
    return false
  }
  