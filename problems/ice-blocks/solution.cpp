#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    priority_queue<long long, vector<long long>, greater<>> blocks;
    for (int i = 0; i < n; i++) {
        int length;
        cin >> length;
        blocks.push(length);
    }

    long long minutes = 0;
    while (blocks.size() > 1) {
        long long piece = blocks.top();
        blocks.pop();
        piece += blocks.top();
        blocks.pop();
        blocks.push(piece);
        minutes += piece;
    }

    cout << minutes << '\n';
}
