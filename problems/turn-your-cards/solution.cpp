#include <bits/stdc++.h>
using namespace std;

struct Block {
    int size = 1;
    array<int, 2> first{}, last{}, longest{};
    bool turned = false;

    void turn() {
        swap(first[0], first[1]);
        swap(last[0], last[1]);
        swap(longest[0], longest[1]);
        turned = !turned;
    }
};

vector<Block> tree_;
string cards;
int best, open_;

void join(int block) {
    const Block &a = tree_[2 * block], &b = tree_[2 * block + 1];
    Block &both = tree_[block];
    both.size = a.size + b.size;
    for (int c = 0; c < 2; c++) {
        both.first[c] = a.first[c] == a.size ? a.size + b.first[c] : a.first[c];
        both.last[c] = b.last[c] == b.size ? b.size + a.last[c] : b.last[c];
        both.longest[c] = max({a.longest[c], b.longest[c], a.last[c] + b.first[c]});
    }
}

void handDown(int block) {
    if (!tree_[block].turned) return;
    tree_[2 * block].turn();
    tree_[2 * block + 1].turn();
    tree_[block].turned = false;
}

void build(int block, int low, int high) {
    if (low == high) {
        int colour = cards[low - 1] == 'R';
        tree_[block].first[colour] = tree_[block].last[colour] = tree_[block].longest[colour] = 1;
        return;
    }
    int middle = (low + high) / 2;
    build(2 * block, low, middle);
    build(2 * block + 1, middle + 1, high);
    join(block);
}

void turn(int block, int low, int high, int from, int to) {
    if (from > high || to < low) return;
    if (from <= low && high <= to) {
        tree_[block].turn();
        return;
    }
    handDown(block);
    int middle = (low + high) / 2;
    turn(2 * block, low, middle, from, to);
    turn(2 * block + 1, middle + 1, high, from, to);
    join(block);
}

void look(int block, int low, int high, int from, int to) {
    if (from > high || to < low) return;
    if (from <= low && high <= to) {
        const Block &here = tree_[block];
        best = max({best, here.longest[1], open_ + here.first[1]});
        open_ = here.last[1] == here.size ? open_ + here.size : here.last[1];
        return;
    }
    handDown(block);
    int middle = (low + high) / 2;
    look(2 * block, low, middle, from, to);
    look(2 * block + 1, middle + 1, high, from, to);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q >> cards;
    tree_.resize(4 * n);
    build(1, 1, n);
    while (q--) {
        int type, from, to;
        cin >> type >> from >> to;
        if (type == 1) turn(1, 1, n, from, to);
        else {
            best = open_ = 0;
            look(1, 1, n, from, to);
            cout << best << '\n';
        }
    }
}
