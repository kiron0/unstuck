#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, wagon;
    cin >> n >> k >> wagon;
    vector<int> next(n + 1);
    for (int i = 1; i <= n; i++) cin >> next[i];
    vector<bool> is_blue(n + 1);
    while (k--) {
        int blue;
        cin >> blue;
        is_blue[blue] = true;
    }
    int groups = 0;
    bool before = false;
    for (; wagon != 0; wagon = next[wagon]) {
        if (is_blue[wagon] && !before) groups++;
        before = is_blue[wagon];
    }
    cout << groups << "\n";
}
