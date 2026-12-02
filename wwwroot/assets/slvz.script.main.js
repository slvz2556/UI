

//================= Drop list ==============================
window.SLVZDropDown = {
    Open: function (el) {
        setTimeout(function () {
            var element = el.parentElement.querySelectorAll('.slvz-drop-down-list, .slvz-overflow-menu-list');

            var _svg = el.querySelector('.slvz-arrow');
            if (_svg != null) _svg.style.transform = "rotate(90deg)";

            element.forEach((e) => {
                if (e.classList.contains('drop-hide')) e.classList.remove('drop-hide');
                e.classList.add('drop-show');
            });
        }, 50);
    },

    OpenSub: function (el) {
        var element = el.querySelector('.slvz-sub-menu');
        if (element.classList.contains('drop-hide')) element.classList.remove('drop-hide');
        element.classList.add('drop-show');
    },

    CancelAll: function () {
        var el = document.activeElement;
        if (el != null && el.getAttribute) {
            var ignore = el.getAttribute('slvz-ignore');
            if (ignore == 'true') return;
        }

        var elements = document.querySelectorAll('.drop-show');
        elements.forEach(function (e) {
            var _svg = e.parentElement.querySelector('.slvz-arrow');
            if (_svg != null) _svg.style.transform = "rotate(0deg)";

            if (e.classList.contains('drop-show')) e.classList.remove('drop-show');
            e.classList.add('drop-hide');
        });
    }
};
document.addEventListener('click', function () {
    SLVZDropDown.CancelAll();
});






//================= Bottom sheet dialog ==============================
let dialog;
let _dialog_moving = false;
let _dialog_startY = 0, _dialog_delta;
const onDialogMove = e => {
    if (!_dialog_moving)
        return;

    const delta = Math.min(1400, Math.max(0, e.clientY - _dialog_startY));
    dialog.style.transform = 'translateY(' + delta + 'px)';
    _dialog_delta = delta;
};
const onDialogMoveEnd = e => {
    if (!_dialog_moving || !dialog)
        return;

    if (_dialog_delta >= 100) {
        dialog.querySelector('.btn-dialog-done').click();
    } else {

        dialog.style.transition = 'transform 0.3s ease';

        dialog.style.transform = 'translateY(0)';

        setTimeout(() => dialog.style.transition = '', 300);

    }

    _dialog_moving = false;
};
function onDialogDragStart(e, el) {
    dialog = el.parentElement;
    _dialog_startY = e.clientY;
    _dialog_delta = 0;
    _dialog_moving = true;
    dialog.style.transition = '';
}
window.addEventListener("pointermove", onDialogMove);
window.addEventListener("pointerup", onDialogMoveEnd);
window.addEventListener("pointercancel", onDialogMoveEnd);

