#include <bits/stdc++.h>
using namespace std;

int n, top;
string walk;

void go(int ups, int height) {
    if (static_cast<int>(walk.size()) == 2 * n) {
        cout << walk << '\n';
        return;
    }
    if (height > 0) {
        walk.push_back('d');
        go(ups, height - 1);
        walk.pop_back();
    }
    if (ups < n && height < top) {
        walk.push_back('u');
        go(ups + 1, height + 1);
        walk.pop_back();
    }
}

int main() {
    cin >> n >> top;
    go(0, 0);
}
