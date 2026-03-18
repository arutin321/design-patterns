# iterator-pattern

反復的に処理を行うものを抽象化したもの

```mermaid
classDiagram

    Iterable --> Iterator: Creates
    BookShelfIterator ..|> Iterator
    BookShelfIterator o--> BookShelf
    BookShelf ..|> Iterable
    BookShelf o--> Book

    class Book{
        name
        + getName()
    }
    class Iterable{
        <<interface>>
        # iterator()
    }
    class Iterator{
        <<interface>>
        # hasNext()
        # next()
    }
    class BookShelfIterator{
        bookShelf
        index
        hasNext()
        next()
    }
    class BookShelf{
        book
        last
        getBookAt()
        appendBook()
        getLength()
        iterator()
    }
```