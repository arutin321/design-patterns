# iterator-pattern

反復的に処理を行うものを抽象化したもの  
「**次の要素はこれです**」  
っていう振る舞いをする。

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

## メリット

1. コレクションの内部構造の隠蔽が可能である
2. Interfaceの共有で反復処理の実装が可能
