/**
 * Iteratorインタフェース  
 * コレクションの要素を順番にアクセスするインタフェース
 **/
interface Iterator<T> {
    /**
     * 次の要素があるかどうかを判定する
     * @virtual
     * @returns {boolean} 次の要素がある場合はtrue、ない場合はfalse
     **/
    hasNext(): boolean;
    /**
     * 次の要素を返して次の要素に移動する
     * @virtual
     * @returns {T} 次の要素
     */
    next(): T;
}

/**
 * Iterableインタフェース  
 * コレクションを表すインタフェース
 */
interface Iterable<T> {
    /**
     * Iteratorを生成する
     * @virtual
     * @returns {Iterator<T>}　コレクションを走査するIteratorを返す
     */
    iterator(): Iterator<T>;
}

class Book {
    constructor(private name: string) {}

    /**
     * 書籍名を取得する
     * @returns {string} 書籍名
     */
    public getName(): string {
        return this.name;
    }
}

class BookShelf implements Iterable<Book> {
    private books: Book[] = [];

    /**
     * 指定されたインデックスの書籍を取得する
     * @param index 取得する書籍のインデックス
     * @returns {Book} indexに対応するBookを返す
     * @throws indexが範囲外の場合はエラーをスローする
     */
    public getBookAt(index: number): Book {
        if (this.books[index] === undefined) {
            throw new Error("Index out of bounds.");
        }
        return this.books[index];
    }

    /**
     * 書籍を追加する
     * @param book 追加する書籍
     */
    public appendBook(book: Book): void {
        this.books.push(book);
    }

    /**
     * 本棚の書籍数を取得する
     * @returns {number} 本棚の書籍数
     */
    public getLength(): number {
        return this.books.length;
    }

    /** @override */
    iterator(): Iterator<Book> {
        return new BookShelfIterator(this);
    }
}

class BookShelfIterator implements Iterator<Book> {
    private position: number = 0;

    constructor(private bookShelf: BookShelf) {}

    /**
     * @override
     */
    hasNext(): boolean {
        return this.position < this.bookShelf.getLength();
    }

    /**
     * @override
     */
    next(): Book {
        if (!this.hasNext()) {
            throw new Error("No more books.");
        }
        const book = this.bookShelf.getBookAt(this.position);
        this.position++;
        return book;
    }
}

const bookShelf = new BookShelf();

bookShelf.appendBook(new Book("僕ヤバ 1巻"));
bookShelf.appendBook(new Book("僕ヤバ 2巻"));
bookShelf.appendBook(new Book("僕ヤバ 3巻"));
bookShelf.appendBook(new Book("僕ヤバ 4巻"));

const iterator = bookShelf.iterator();

while (iterator.hasNext()) {
    const book = iterator.next();
    console.log(book.getName());
}
