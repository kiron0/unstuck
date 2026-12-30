#include <bits/stdc++.h>
using namespace std;

struct Book {
    int left = 0, right = 0, size = 1;
    unsigned rank = 0;
    bool mirrored = false;
};

vector<Book> books;

void open(int at) {
    Book &book = books[at];
    if (!book.mirrored) return;
    swap(book.left, book.right);
    if (book.left) books[book.left].mirrored ^= true;
    if (book.right) books[book.right].mirrored ^= true;
    book.mirrored = false;
}

void count(int at) {
    books[at].size = books[books[at].left].size + books[books[at].right].size + 1;
}

pair<int, int> cut(int at, int first) {
    if (!at) return {0, 0};
    open(at);
    int before = books[books[at].left].size;
    if (before >= first) {
        pair<int, int> parts = cut(books[at].left, first);
        books[at].left = parts.second;
        count(at);
        return {parts.first, at};
    }
    pair<int, int> parts = cut(books[at].right, first - before - 1);
    books[at].right = parts.first;
    count(at);
    return {at, parts.second};
}

int join(int one, int other) {
    if (!one || !other) return one + other;
    if (books[one].rank > books[other].rank) {
        open(one);
        books[one].right = join(books[one].right, other);
        count(one);
        return one;
    }
    open(other);
    books[other].left = join(one, books[other].left);
    count(other);
    return other;
}

void walk(int at) {
    if (!at) return;
    open(at);
    walk(books[at].left);
    cout << at << ' ';
    walk(books[at].right);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    books.resize(n + 1);
    books[0].size = 0;
    mt19937 random(7);
    int row = 0;
    for (int i = 1; i <= n; i++) {
        books[i].rank = unsigned(random());
        row = join(row, i);
    }
    while (m--) {
        int a, b;
        cin >> a >> b;
        pair<int, int> outer = cut(row, b);
        pair<int, int> inner = cut(outer.first, a - 1);
        books[inner.second].mirrored ^= true;
        row = join(join(inner.first, inner.second), outer.second);
    }
    walk(row);
    cout << '\n';
}
