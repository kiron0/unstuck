#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, front = 0, back = 0;
    cin >> n >> m;
    for (int i = 0; i < n + m; i++) {
        int card;
        cin >> card;
        if (i < n) front ^= card;
        else back ^= card;
    }
    cout << (front & back) << "\n";
}
