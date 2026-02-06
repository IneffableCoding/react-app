import CardButton from '../CardButton/CardButton';
import './JournalAddButton.css';

function JournalAddButton() {

    return (
        <CardButton className="journal-add">
            <img className='plus' src="/plus.svg" alt="Кнопка увеличить" />
            Новое вопоминание
        </CardButton>
    );
}

export default JournalAddButton;